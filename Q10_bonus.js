const gradeScore = (score) => {
  if (score >= 70 && score <= 100) {
    return "A"
  } else if (score >= 60) {
    return "B"
  } else if (score >= 50) {
    return "C"
  } else if (score >= 40) {
    return "D"
  } else {
    return "F"
  }
}

function summarizeStudent(students) {
  return students.map(student => {
    const grade = gradeScore(student.score)
    return `${student.name} scored ${student.score} — ${grade}`
  })
}

const students = [
  { name: "Amara", score: 88 },
  { name: "John", score: 62 },
  { name: "Ada", score: 55 },
  { name: "Paul", score: 45 },
  { name: "Zainab", score: 30 }
]

console.log(summarizeStudent(students))