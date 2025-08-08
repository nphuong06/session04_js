interface StudentInfo {
    name: string;
    age: number;
    email: string;
}

function printStudentIntroduction(student: StudentInfo): void {
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`);
}

const studentExample: StudentInfo = {
    name: "Nguyễn Văn An",
    age: 20,
    email: "an.nguyen@example.com"
};

printStudentIntroduction(studentExample);
