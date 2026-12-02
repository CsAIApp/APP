/**
 * Lightweight Stateful React Tree Renderer for Component, Screen & Layout Matrix Tests
 * Supports functional components, forwardRef, useState, useMemo, useRef, useEffect, useCallback,
 * and deep tree queries (getByTestId, queryByTestId, getAllByText, firePress, fireChangeText, fireBlur).
 */

import React from 'react';
import { StyleSheet } from 'react-native';

export interface RenderedNode {
  type: any;
  props: Record<string, any>;
  children: (RenderedNode | string)[];
}

export function createTestHarness(renderElement: () => React.ReactElement) {
  const states: any[] = [];
  const refs: { current: any }[] = [];
  const memos: { deps: any[] | undefined; value: any }[] = [];
  let hookCursor = 0;

  // Hook dispatcher that intercepts React's internal dispatcher during synchronous render
  const dispatcher = {
    useState(initialValue: any) {
      const idx = hookCursor++;
      if (!(idx in states)) {
        states[idx] =
          typeof initialValue === 'function' ? initialValue() : initialValue;
      }
      const setState = (updater: any) => {
        const next =
          typeof updater === 'function' ? updater(states[idx]) : updater;
        states[idx] = next;
      };
      return [states[idx], setState];
    },
    useRef(initialValue: any) {
      const idx = hookCursor++;
      if (!refs[idx]) {
        refs[idx] = {
          current: initialValue ?? {
            focus: () => {},
            scrollToEnd: () => {},
            scrollTo: () => {},
          },
        };
      }
      return refs[idx];
    },
    useMemo(factory: () => any, deps?: any[]) {
      const idx = hookCursor++;
      const prev = memos[idx];
      const changed =
        !prev ||
        !deps ||
        !prev.deps ||
        deps.some((d, i) => !Object.is(d, prev.deps![i]));
      if (changed) {
        memos[idx] = { deps, value: factory() };
      }
      return memos[idx].value;
    },
    useCallback(cb: any) {
      hookCursor++;
      return cb;
    },
    useEffect() {
      hookCursor++;
    },
    useContext(ctx: any) {
      return ctx?._currentValue;
    },
  };

  function expandElement(node: any): RenderedNode | string | null {
    if (node === null || node === undefined || typeof node === 'boolean') {
      return null;
    }
    if (typeof node === 'string' || typeof node === 'number') {
      return String(node);
    }
    if (Array.isArray(node)) {
      const children: (RenderedNode | string)[] = [];
      for (const item of node) {
        const exp = expandElement(item);
        if (exp !== null) {
          if (typeof exp === 'object' && exp.type === 'Fragment') {
            children.push(...exp.children);
          } else {
            children.push(exp);
          }
        }
      }
      return { type: 'Fragment', props: {}, children };
    }

    const { type, props = {} } = node;

    if (type === React.Fragment) {
      return expandElement(props.children);
    }

    // forwardRef object
    if (type && typeof type === 'object' && typeof type.render === 'function') {
      const fakeRef = props.ref || {
        current: { focus: () => {}, scrollToEnd: () => {} },
      };
      const rendered = type.render(props, fakeRef);
      return expandElement(rendered);
    }

    // Function component
    if (typeof type === 'function') {
      const rendered = type(props);
      return expandElement(rendered);
    }

    // Host element (View, Text, Pressable, TextInput, etc.)
    const resolvedProps = { ...props };
    if (typeof resolvedProps.style === 'function') {
      resolvedProps.style = resolvedProps.style({ pressed: false });
    }
    resolvedProps.flattenedStyle = StyleSheet.flatten(resolvedProps.style);

    const rawChildren = Array.isArray(props.children)
      ? props.children
      : props.children !== undefined
      ? [props.children]
      : [];

    const children: (RenderedNode | string)[] = [];
    for (const child of rawChildren) {
      const exp = expandElement(child);
      if (exp !== null) {
        if (typeof exp === 'object' && exp.type === 'Fragment') {
          children.push(...exp.children);
        } else {
          children.push(exp);
        }
      }
    }

    return {
      type: String(type),
      props: resolvedProps,
      children,
    };
  }

  function renderTree(): RenderedNode {
    hookCursor = 0;
    const reactInternals: any =
      (React as any).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ||
      (React as any).__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;

    const prevDispatcher = reactInternals?.H || reactInternals?.ReactCurrentDispatcher?.current;
    if (reactInternals) {
      if ('H' in reactInternals) {
        reactInternals.H = dispatcher;
      } else if (reactInternals.ReactCurrentDispatcher) {
        reactInternals.ReactCurrentDispatcher.current = dispatcher;
      }
    }

    try {
      const rootEl = renderElement();
      const tree = expandElement(rootEl);
      return typeof tree === 'object' && tree !== null
        ? tree
        : { type: 'Root', props: {}, children: tree ? [tree] : [] };
    } finally {
      if (reactInternals) {
        if ('H' in reactInternals) {
          reactInternals.H = prevDispatcher;
        } else if (reactInternals.ReactCurrentDispatcher) {
          reactInternals.ReactCurrentDispatcher.current = prevDispatcher;
        }
      }
    }
  }

  function findAll(predicate: (node: RenderedNode) => boolean): RenderedNode[] {
    const root = renderTree();
    const matches: RenderedNode[] = [];
    function walk(n: RenderedNode | string) {
      if (typeof n === 'string') return;
      if (predicate(n)) matches.push(n);
      for (const c of n.children) walk(c);
    }
    walk(root);
    return matches;
  }

  function getTextContent(node: RenderedNode | string): string {
    if (typeof node === 'string') return node;
    return node.children.map(getTextContent).join('');
  }

  return {
    getTree: renderTree,
    findAll,
    queryByTestId(testID: string): RenderedNode | null {
      const found = findAll((n) => n.props.testID === testID);
      return found[0] || null;
    },
    getByTestId(testID: string): RenderedNode {
      const node = this.queryByTestId(testID);
      if (!node) {
        throw new Error(`Unable to find element with testID="${testID}"`);
      }
      return node;
    },
    queryAllByText(text: string): RenderedNode[] {
      return findAll(
        (n) =>
          n.type === 'Text' &&
          getTextContent(n).includes(text)
      );
    },
    getTextContent,
    async firePress(testID: string) {
      const node = this.getByTestId(testID);
      if (node.props.disabled) return;
      if (typeof node.props.onPress === 'function') {
        await node.props.onPress();
      }
    },
    fireChangeText(testID: string, value: string) {
      const node = this.getByTestId(testID);
      if (typeof node.props.onChangeText === 'function') {
        node.props.onChangeText(value);
      }
    },
    fireBlur(testID: string) {
      const node = this.getByTestId(testID);
      if (typeof node.props.onBlur === 'function') {
        node.props.onBlur({ nativeEvent: {} });
      }
    },
    fireFocus(testID: string) {
      const node = this.getByTestId(testID);
      if (typeof node.props.onFocus === 'function') {
        node.props.onFocus({ nativeEvent: {} });
      }
    },
  };
}

export function createSuiteRunner(suiteName: string) {
  const tests: { name: string; fn: () => void | Promise<void> }[] = [];

  function test(name: string, fn: () => void | Promise<void>) {
    tests.push({ name, fn });
  }

  function expect(actual: any) {
    return {
      toBe(expected: any) {
        if (!Object.is(actual, expected)) {
          throw new Error(`Expected ${JSON.stringify(expected)}, received ${JSON.stringify(actual)}`);
        }
      },
      toEqual(expected: any) {
        const a = JSON.stringify(actual);
        const b = JSON.stringify(expected);
        if (a !== b) {
          throw new Error(`Expected ${b}, received ${a}`);
        }
      },
      toBeGreaterThanOrEqual(min: number) {
        if (!(actual >= min)) {
          throw new Error(`Expected ${actual} to be >= ${min}`);
        }
      },
      toBeLessThanOrEqual(max: number) {
        if (!(actual <= max)) {
          throw new Error(`Expected ${actual} to be <= ${max}`);
        }
      },
      toBeTruthy() {
        if (!actual) {
          throw new Error(`Expected truthy value, received ${JSON.stringify(actual)}`);
        }
      },
      toBeFalsy() {
        if (actual) {
          throw new Error(`Expected falsy value, received ${JSON.stringify(actual)}`);
        }
      },
      toContain(substring: any) {
        if (typeof actual === 'string' || Array.isArray(actual)) {
          if (!actual.includes(substring)) {
            throw new Error(`Expected ${JSON.stringify(actual)} to contain ${JSON.stringify(substring)}`);
          }
        } else {
          throw new Error(`Target is not string or array: ${JSON.stringify(actual)}`);
        }
      },
    };
  }

  async function runSuite() {
    console.log(`\n=== ${suiteName} ===`);
    let passed = 0;
    let failed = 0;
    for (const t of tests) {
      try {
        await t.fn();
        passed++;
        console.log(`  ✓ ${t.name}`);
      } catch (err: any) {
        failed++;
        console.error(`  ✗ ${t.name}`);
        console.error(`    ${err?.message || err}`);
      }
    }
    return { passed, failed };
  }

  return { test, expect, runSuite };
}
