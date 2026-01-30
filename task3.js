num1=80;
sum1=0;
//subproblem=1
while(num1<=131){
    num1++;
    if(num1%2!==0){
        sum1=sum1+num1;
        console.log('sum of odd:',sum1);
    }

}
//subproblem=2
 

num2=206;
sum2=0;
while(num2<311){
    num2++;
    if(num2 % 2==0){
        sum2=num2+sum2;
        console.log('sum of even:',sum2);
    }

}