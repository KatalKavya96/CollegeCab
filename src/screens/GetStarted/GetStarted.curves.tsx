import React from 'react';
import { Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import styles from './GetStarted.styles';

const { width, height } = Dimensions.get('window');

export default function Curves() {
  return (
    <Svg
      width={width}
      height={height * 0.9}
      style={styles.curves}
      viewBox={`0 0 ${width} ${height * 0.9}`}
    >
      <Path
        d={`M ${width*0.15} ${height*0.1}
            C ${width*0.35} ${height*0.25}, ${width*0.45} ${height*0.55}, ${width*0.25} ${height*0.85}`}
        stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} fill="none"
      />
      <Path
        d={`M ${width*0.22} ${height*0.08}
            C ${width*0.45} ${height*0.3}, ${width*0.55} ${height*0.6}, ${width*0.32} ${height*0.88}`}
        stroke="rgba(255,255,255,0.35)" strokeWidth={1.5} fill="none"
      />
      <Path
        d={`M ${width*0.30} ${height*0.06}
            C ${width*0.55} ${height*0.33}, ${width*0.65} ${height*0.63}, ${width*0.40} ${height*0.91}`}
        stroke="rgba(255,255,255,0.18)" strokeWidth={1.5} fill="none"
      />
    </Svg>
  );
}
