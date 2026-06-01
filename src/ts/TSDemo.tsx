import { Button, View } from 'react-native';

export default () =>{

    const add = (n1:number, n2:number):number =>{
        return n1 + n2;
    };

    const onButtonPress:() => void = () => {
        const a:number = 12;
        console.log(a);
        console.log(add(7,8));

        const num:Number = new Number(13);
        console.log(num.valueOf());

        const s1:string = 'Hello';
        console.log(s1);

        // 数组
        const a1:number[] = [1,2,3];
        console.log(a1);
        const a2:Array<number> = [1,2,3];
        console.log(a2);
        const a3:Array<number> = new Array(5);
        a3[1] = 6;
        a3.push(10);
        console.log(a3);
        const a4:Array<number | string> = new Array();
        a4.push(8);
        a4.push('bob');
        console.log(a4);

        // 元组 = 固定位置元素类型的数组
        const t1:[string,number,boolean] = ['nihao',3,true];
        console.log(t1);
        console.log(t1[1]);
        t1.push(100);
        console.log(t1);

        // 枚举
        enum Job{
            Teacher,
            Shopper,
        }
        console.log(Job.Shopper);
        enum City{
            Haning = '海宁',
            Wuxi = '无锡',
            Wuzhong = '吴忠',
        }
        console.log(City.Wuxi);

        // 函数
        const f1:() => void = () =>{
            console.log(f1);
        };
        f1();

        const f2:(s:string) => void = (s:string) =>{
            console.log(s);
        };
        f2('hello');

        const f3 : (name:string, value?:number) => void = (name:string = 'Haier', value?:number) =>{
            console.log(`可选参数：${name}, ${value || 10}`);
        };
        f3('nima');
        const f4  = (name:string, value:number = 100) =>{
            console.log(`默认参数：${name}, ${value}`);
        };
        f4('nimei');

        // 类型文件和命名空间
        const student:Student = {
            name:'张三',
            age:10,
            hobby:['跳舞','瑜伽'],
        } as Student;
        console.log(student);

        const worker:Worker = {
            name: '张四',
            age: 70,
            height: 180,
            hobby: ['囸', '抗水泥'],
        } as unknown as Worker;
        console.log(worker);

        // 命名空间
        const dog:Info.Dog = {
            name:'阿黄',
            color:'#黄色',
        } as Info.Dog;
        console.log(dog);
    };

    return(
        <View>
            <Button
                title="按钮"
                onPress={onButtonPress}/>
        </View>
    );
};
