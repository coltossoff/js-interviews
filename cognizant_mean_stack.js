const studentsData = [
    { name: dhruva
    marks: [{ m: 80},{ p: 90}, {c: 40}]
    },
    { name: koushik
    marks: [{ m: 100},{ p: 50}, {c: 70}]
    },
    { name: praveen
    marks: [{ m: 65},{ p: 80}, {c: 70}]
    }
    ]
     
    // Write a simple code to get the toppers for each subject
    // Example
    // result = { m: [koushik], p: [dhruva], c: [koushik, praveen]}
    let m = { name: '', score: 0};
    let p = { name: '', score: 0};
    let c = { name: '', score: 0};
    for (let o of studentsData) {
        for (let mark of o.marks) {
            if (mark?.m) {
                if (mark.m > m) {
                    m.name = o.name;
                    m.score = mark.m;
                }
            }
            if (mark?.p) {
                if (mark.o > o) {
                    p.name = o.name;
                    p.score = mark.p;
                }
            }
            if (mark?.c) {
                if (mark.c > m) {
                    c.name = o.name;
                    c.score = mark.c;
                }
            }
        }
    }
    // let result = {
    //     m: m.name,
    //     p: 
    // }


    // Gemini solution
   function getToppers(students) {
        const scores = students.reduce((acc, student) => {
            student.marks.map(mark => {
                const subject = Object.keys(mark)[0];
                const score = mark[subject];

                if (!acc[subject] || score > acc[subject].score) {
                    acc[subject] = { score, names: [student.name] };
                } else if (score === acc[subject].score) {
                    acc[subject].names.push(student.name);
                }
            });
            return acc;
        }, {});

        return Object.keys(scores).reduce((acc, subject) => {
            acc[subject] = scores[subject].names;
            return acc;
        }, {});
    }

    console.log(getToppers(studentsData));
    
// ------------------------------------------------------------------------------------------------------

    const sData = [
        { employeeName: 'Jonson', salyRange: 15000, age: 35 },
        { employeeName: 'John', salyRange: 11000, age: 40 },
        { employeeName: 'Chris', salyRange: 9000, age: 25 },
      ];
       
    //   Write a simple code to get the employee having salary range between 14000 and 16000?
    
    let result = sData.filter(f => 14000 < f < 16000);