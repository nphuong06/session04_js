type Learner = {
    readonly learnerId: string;
    name: string;
    email: string;
    hasCompleted: boolean;
    finalScore?: number;
};

type TrainingProgram = {
    programId: string;
    title: string;
    instructor: string;
    participants: Learner[];
    isActive: boolean;
};

type TrainingCenter = {
    schoolName: string;
    year: number;
    programs: TrainingProgram[];
};

function getCompletedLearners(program: TrainingProgram): Learner[] {
    return program.participants.filter((learner) => learner.hasCompleted);
}

function calculateAverageScore(program: TrainingProgram): number | null {
    const completedLearners = program.participants.filter(
        (learner) => learner.finalScore !== undefined
    );

    if (completedLearners.length === 0) return null;

    const totalScore = completedLearners.reduce(
        (sum, learner) => sum + (learner.finalScore ?? 0),
        0
    );

    return totalScore / completedLearners.length;
}

function printProgramReport(center: TrainingCenter): void {
    console.log(`=== TRUNG TÂM: ${center.schoolName} (${center.year}) ===\n`);
    center.programs.forEach((program, index) => {
        const total = program.participants.length;
        const completed = getCompletedLearners(program).length;
        const avgScore = calculateAverageScore(program);

        console.log(
            `${index + 1}. Chương trình: ${program.title} (GV: ${program.instructor})`
        );
        console.log(`- Tổng học viên: ${total}`);
        console.log(`- Hoàn thành: ${completed} học viên`);
        console.log(`- Trung bình điểm: ${avgScore ?? "N/A"}`);
        console.log(`- Trạng thái: ${program.isActive ? "ĐANG MỞ" : "ĐÃ ĐÓNG"}`);
        console.log("");
    });
}

const sampleCenter: TrainingCenter = {
    schoolName: "Trung tâm Đào tạo Công nghệ",
    year: 2025,
    programs: [
        {
            programId: "TP001",
            title: "Lập trình TypeScript",
            instructor: "Nguyễn Văn A",
            isActive: true,
            participants: [
                {
                    learnerId: "L001",
                    name: "Trần Thị B",
                    email: "b@example.com",
                    hasCompleted: true,
                    finalScore: 8.5,
                },
                {
                    learnerId: "L002",
                    name: "Lê Văn C",
                    email: "c@example.com",
                    hasCompleted: false,
                },
            ],
        },
        {
            programId: "TP002",
            title: "Thiết kế UI/UX",
            instructor: "Phạm Thị D",
            isActive: false,
            participants: [
                {
                    learnerId: "L003",
                    name: "Ngô Minh E",
                    email: "e@example.com",
                    hasCompleted: true,
                    finalScore: 9.0,
                },
            ],
        },
    ],
};

printProgramReport(sampleCenter);
  