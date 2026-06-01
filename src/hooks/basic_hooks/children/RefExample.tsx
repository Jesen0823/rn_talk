import React, {useState, useEffect, useRef} from 'react';
import {View, Text, Button, TextInput, StyleSheet} from 'react-native';

const RefExample = () => {
  const [text, setText] = useState('');
  const [renderCount, setRenderCount] = useState(0);

  const inputRef = useRef<TextInput>(null);
  const previousTextRef = useRef('');
  const renderCountRef = useRef(0);

  renderCountRef.current += 1;

  useEffect(() => {
    previousTextRef.current = text;
  }, [text]);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useRef 存储可变值</Text>
      <Text style={styles.result}>当前文本: {text}</Text>
      <Text style={styles.result}>上次文本: {previousTextRef.current}</Text>
      <Text style={styles.result}>渲染次数（useState）: {renderCount}</Text>
      <Text style={styles.result}>
        渲染次数（useRef）: {renderCountRef.current}
      </Text>
      <Button title="聚焦输入框" onPress={() => inputRef.current?.focus()} />
      <TextInput
        ref={inputRef}
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="输入文字..."
      />
      <Button
        title="手动增加渲染计数"
        onPress={() => setRenderCount(prev => prev + 1)}
      />
      <Text style={styles.note}>
        注意：useRef 修改不触发重新渲染，适合存储渲染相关的数据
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
    fontSize: 16,
    color: '#666',
    marginVertical: 5,
  },
  note: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
    fontStyle: 'italic',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
  },
});

export default RefExample;
