import React, {useReducer, useState} from 'react';
import {View, Text, Button, TextInput, StyleSheet} from 'react-native';

interface FormState {
  username: string;
  email: string;
  password: string;
  errors: {
    username?: string;
    email?: string;
    password?: string;
  };
}

type FormAction =
  | {type: 'set_field'; field: keyof FormState; value: string}
  | {type: 'validate'}
  | {type: 'reset'};

const initialFormState: FormState = {
  username: '',
  email: '',
  password: '',
  errors: {},
};

/*
reducer 函数Reducer 就是一个"黑盒子"，它接收当前状态和一个操作，返回一个新的状态。
特点：
- 纯函数（相同输入总是产生相同输出）
- 不直接修改原 state，返回新对象
- 状态更新逻辑集中管理
*/
const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case 'set_field':
      return {
        ...state,
        [action.field]: action.value,
        errors: {...state.errors, [action.field]: undefined},
      };
    case 'validate':
      const errors: FormState['errors'] = {};
      if (!state.username) errors.username = '用户名不能为空';
      if (!state.email || !state.email.includes('@'))
        errors.email = '邮箱格式不正确';
      if (state.password.length < 6) errors.password = '密码至少6位';
      return {...state, errors};
    case 'reset':
      return initialFormState;
    default:
      return state;
  }
};

const FormExample = () => {
  // 生成表单状态和 dispatch 函数，用于更新表单状态
  // dispatch 就是"操作句柄"，用于触发reducer 计算新状态
  const [form, dispatch] = useReducer(formReducer, initialFormState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    dispatch({type: 'validate'});
    setSubmitted(true);
  };

  const isValid =
    Object.keys(form.errors).length === 0 &&
    form.username &&
    form.email &&
    form.password.length >= 6;

  return (
    <View style={styles.section}>
      <Text style={styles.title}>useReducer 表单处理</Text>
      <View style={styles.formGroup}>
        <Text>用户名:</Text>
        <TextInput
          style={styles.input}
          value={form.username}
          onChangeText={text =>
            dispatch({type: 'set_field', field: 'username', value: text})
          }
          placeholder="请输入用户名"
        />
        {form.errors.username && (
          <Text style={styles.error}>{form.errors.username}</Text>
        )}
      </View>
      <View style={styles.formGroup}>
        <Text>邮箱:</Text>
        <View style={styles.inputContainer}>
          <Button
            title="设置邮箱"
            onPress={() =>
              dispatch({
                type: 'set_field',
                field: 'email',
                value: 'test@example.com',
              })
            }
          />
        </View>
        {form.errors.email && (
          <Text style={styles.error}>{form.errors.email}</Text>
        )}
      </View>
      <View style={styles.formGroup}>
        <Text>密码:</Text>
        <View style={styles.inputContainer}>
          <Button
            title="设置密码"
            onPress={() =>
              dispatch({type: 'set_field', field: 'password', value: '123456'})
            }
          />
        </View>
        {form.errors.password && (
          <Text style={styles.error}>{form.errors.password}</Text>
        )}
      </View>
      <View style={styles.buttonRow}>
        <Button title="提交" onPress={handleSubmit} />
        <Button title="重置" onPress={() => dispatch({type: 'reset'})} />
      </View>
      {submitted && isValid && (
        <Text style={styles.success}>表单验证通过！</Text>
      )}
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  formGroup: {
    marginVertical: 8,
  },
  inputContainer: {
    marginTop: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
  },
  error: {
    color: '#ff3b30',
    fontSize: 12,
    marginTop: 2,
  },
  success: {
    color: '#34c759',
    fontSize: 14,
    marginTop: 10,
  },
});

export default FormExample;
