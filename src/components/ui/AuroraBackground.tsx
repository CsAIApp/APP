import React from 'react';
import { AppBackground } from './AppBackground';

interface Props {
  children?: React.ReactNode;
}

export const AuroraBackground = ({ children }: Props) => {
  return <AppBackground>{children}</AppBackground>;
};

export default AuroraBackground;
