const school = {
    name: "Greenwood High",
    intructors: [
        {
            name: "Mr. Smith",
            course: "Full Stack Development"
        },
        {
            name: "Ms. Johnson",
            course: "Data Science"
        }
    ],
    students: [
        {
            name: "Allen",
            courses: [
                "React.js", "Express.js", "MongoDB", "excel"
            ]
        },
        {
            name: "Francis",
            courses: [
                "Python", "Machine Learning", "Data Analysis", "html"
            ]
        }
    ]
}

const express = require('express')
const app = express()


//middleware ( mansion: to parse json data from request body & unmansion: make it available in req.body)
express.json()
express.urlencoded({ extended: true })

// endpoint - used to fetch information about the school

app.get("/intructors", (req, res) => {
    const intructors = school.intructors

    return res.json({
        message: "instructors retrievd succefully",
        data: intructors
    })
})

app.get("/students", (req, res) => {
    const students = school.students

    return res.json({
        message: "Students details retrieved successfully",
        data: students
    })
})


app.listen("5000", () => {
    console.log("Server is runningon port 5000")
})