import React, {useReducer} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

type CounterAction =
  | {type: 'increment'}
  | {type: 'decrement'}
  | {type: 'reset'}
  | {type: 'increment_by'; payload: number};

interface CounterState {
  count: number;
  lastAction: string;
}

const counterReducer = (
  state: CounterState,
  action: CounterAction,
): CounterState => {
  switch (action.type) {
    case 'increment':
      return {count: state.count + 1, lastAction: 'increment'};
    case 'decrement':
      return {count: state.count - 1, lastAction: 'decrement'};
    case 'reset':
      return {count: 0, lastAction: 'reset'};
    case 'increment_by':
      return {
        count: state.count + action.payload,
        lastAction: `increment_by_${action.payload}`,
      };
    default:
      return state;
  }
};

const ReducerCounterExample = () => {
  const [state, dispatch] = useReducer(counterReducer, {
    count: 0,
    lastAction: 'init',
  });

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useReducer 复杂状态管理</Text>
      <Text style={styles.result}>计数: {state.count}</Text>
      <Text style={styles.result}>上次操作: {state.lastAction}</Text>
      <View style={styles.buttonRow}>
        <Button title="+1" onPress={() => dispatch({type: 'increment'})} />
        <Button title="-1" onPress={() => dispatch({type: 'decrement'})} />
        <Button
          title="+5"
          onPress={() => dispatch({type: 'increment_by', payload: 5})}
        />
      </View>
      <Button title="重置" onPress={() => dispatch({type: 'reset'})} />
      <Text style={styles.note}>
        useReducer 将状态更新逻辑集中在 reducer 中，便于维护和调试
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  result: {
    fontSize: 14,
    color: '#666',
    marginVertical: 5,
  },
  note: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
    fontStyle: 'italic',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
});

export default ReducerCounterExample;