function printStudentIntroduction(student) {
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`);
}
const studentExample = {
    name: "Nguyễn Văn An",
    age: 20,
    email: "an.nguyen@example.com"
};
printStudentIntroduction(studentExample);
