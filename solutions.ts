const multiplyValue = (value:number, multiplier:number=2):number =>{
    return value*multiplier;
}


type processType = string | number | boolean;

const processInput = (x:processType):processType => {

    if(typeof(x)==="number"){
        return x * 10;
    }
    if(typeof(x)==="string"){
        return x.trim().toLowerCase();
    }
    if(x===true){
        return "Active"
    }
    else{
        return "Inactive"
    }
}



const formatCoordinate = (cordinate: [number, number, string]):string => {
    const location:readonly [number, number, string] = cordinate;
    return `Location: ${location[2]} (${location[0]}, ${location[1]})`
}



const concatenateArrays = <T> (...arr:T[][]):T[] =>{
    return arr.reduce((acc, curr)=> [...acc,...curr],[] as T[])

}



interface Course  {
    title: string;
    students: number;
    isPublished: boolean;
}

const getPopularCourses = (courses:Course[], minStudents:number):Course[] => {
    return courses.filter(curr => curr.isPublished && curr.students >= minStudents);
}




const pluckValues = <T, K extends keyof T> (items:T[], key:K):T[K][] => {
    return items.map(item => item[key])
}




class Employee {
    protected name: string;
    private baseSalary: number;

    constructor(name:string, baseSalary: number){
        this.name = name;
        this.baseSalary = baseSalary;
    }

    getDetails():string{
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`
    }
}

class Manager extends Employee {
    private department: string;
    constructor(name:string, baseSalary:number, department:string){
        super(name, baseSalary);
        this.department = department;
    }

    getRoleInfo():string{
        return `Manager of ${this.department}: ${this.name}`
    }

}


const validateAgeAsync = async (age:number):Promise<string> => {
    if(age>=18){
        return new Promise((resolve) => {
            setTimeout(()=> {
                resolve("Access Granted")
            }, 1000)
        })
    }
    else{
        throw new Error("Access Denied: Must be 18 or older")
    }
}
