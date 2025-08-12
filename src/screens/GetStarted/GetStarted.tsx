import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './GetStarted.styles';
import Curves from './GetStarted.curves';
import type { GetStartedProps } from './GetStarted.types';

export default function GetStarted(props: GetStartedProps) {
  const nav = useNavigation<any>();
  const goLogin = props.onLogin ?? (() => nav.navigate('Login'));
  const goSignup = props.onSignup ?? (() => nav.navigate('Register'));

  return (
    <View style={styles.root} testID="get-started-root">
      <StatusBar barStyle="light-content" />
      <View style={styles.card}>
        <Curves />

        <View style={styles.titleWrap}>
          <Text style={styles.title}>Get Started!</Text>
          <View style={{ height: 8 }} />
          <View style={styles.line} />
          <View style={{ height: 6 }} />
          <View style={[styles.line, { width: '70%' }]} />
        </View>

        <View style={styles.ctaRow}>
          <TouchableOpacity style={styles.outlinedBtn} onPress={goLogin} testID="btn-login">
            <Text style={styles.outlinedText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filledBtn} onPress={goSignup} testID="btn-signup">
            <Text style={styles.filledText}>Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
