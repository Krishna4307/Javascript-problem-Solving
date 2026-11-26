const students = [
    { id: 1, name: "Rahul", marks: [80, 75, 90] },
    { id: 2, name: "Priya", marks: [45, 55, 60] },
    { id: 3, name: "Arjun", marks: [30, 35, 40] },
    { id: 4, name: "Sneha", marks: [95, 90, 98] },
    { id: 5, name: "Kiran", marks: [60, 65, 70] }
];

function StudentMarksManagement(students){
    const object={}

// =======================================
//     Adding Average and total Marks
// =======================================

    let results=students.map((student)=>{
        const total=student.marks.reduce((acc,mark)=>acc+=mark,0)
        const average=student.marks.reduce((acc,mark)=>acc+=mark,0)/student.marks.length
        let grade=""
        if(average>=90){
            grade="A"
        }
        else if(average>=75){
            grade="B"
        }
        else if(average>=50){
            grade="C"
        }
        else if(average>=35){
            grade="D"
        }
        else{
            grade="Fail"
        }
        
        return {
            ...student,
            total:total,
            average:average,
            grade:grade
        }
    })
    // console.log(results)


// ==============================
//     Passed Students
// ==============================

    const passedStudents=[];
    results.filter((result)=>{
        if(result.grade!=="Fail"){
            passedStudents.push(result.name)
        }
        return;
    })
    // console.log(passedStudents)

// ==============================
//     Class Average Marks
// ==============================

    const classAvg=results.reduce((acc,avg)=>{
        return acc+=avg.average
    },0)

// ==============================
//     Class Topper
// ==============================
    
    const classToppers=results.reduce((acc,student)=>{
        if(acc.total>student.total){
            return acc
        }
        else{
            return student
        }
    },results[0])
    const classTopper={
        Name:classToppers.name,
        Average:classToppers.average
    }

// ==========================================
//     Inserting Data Into Main Obbject
// =========================================

    if(!object[results]){
        object.results=results
    }
    else{
        return;
    }
    if(!object[passedStudents]){
        object.results=results
    }
    else{
        return;
    }
    if(!object[passedStudents]){
        object.passedStudents=passedStudents
    }
    else{
        return;
    }

    if(!object[classTopper]){
        object.Topper=classTopper
    }
    else{
        return;
    }
    if(!object[classAvg]){
        object.classAverage=classAvg/5
    }
    else{
        return;
    }

    return object
}
console.log(StudentMarksManagement(students))