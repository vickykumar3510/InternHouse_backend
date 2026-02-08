const express = require('express')
const cors = require('cors')
const { initializeDatabase } = require('./db/db.connect')

const app = express()

const Job = require('./models/jobPost.models')

app.use(cors())
app.use(express.json())

initializeDatabase()

//API(s)

app.get('/', (req, res) => {
    res.send('Hello, app is working.')
})

//1. add a job post
app.post('/jobs', async (req, res) => {
    try{
        const newJob = new Job(req.body)
        await newJob.save()
        res.status(201).json({message: "New Job Post created.", newJob})

    }catch(error){
        res.status(500).json({error: "failed to added a job post", details: error.message})
    }

})

// 2. read all the jobs

async function readAllJobs(){
    try{
        return await Job.find()
    }catch(error){
        throw error
    }
}

app.get('/jobs', async (req, res) => {
    try{
        const jobs = await readAllJobs();
        if(jobs.length !== 0){
            res.json(jobs)
        } else {
            res.status(404).json({ error: 'no jobs found.'})
        }

    }catch(error){
        res.status(500).json({error: "failed to fetch jobs."})
    }
})

//3. Delete a job post by id

async function deleteJobPost(id){
    try {
        const deleteJob = await Job.findByIdAndDelete(id)
        return deleteJob
    }catch(error){
        throw error
    }
}

app.delete('/jobs/:id', async (req, res) => {
    try{
        const deletedJob = await deleteJobPost(req.params.id)
        if(deletedJob){
            res.status(200).json({message: "Job Post deleted successfully."})
        } else {
            res.status(404).json({error: "Job Post not found."})
        }

    }catch(error){
        res.status(500).json({error: "Failed to delete a jobs post", details: error.message})
    }
})


const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log('Server is running on the PORT', PORT)
})