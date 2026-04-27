import bodyParser from "body-parser";
import cors from "cors"
import express from "express"

import { MongoClient, ObjectId, ServerApiVersion } from 'mongodb';
import config from "./config/index.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = config.PORT || 8000;

app.use(bodyParser.urlencoded({ extended: true }));

const uri = `mongodb+srv://${config.DB_USER}:${config.DB_PASSWORD}@cluster0.rprg1ag.mongodb.net/?appName=Cluster0`;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
console.log(uri)
const client = new MongoClient(uri, {
	serverApi: {
		version: ServerApiVersion.v1,
		strict: true,
		deprecationErrors: true
	}
});

async function run(){
    try {
        await client.connect();

        const workCollection1 = await client.db("work2").collection('works')


   app.get('/work', async (req, res) => {
	   const query = {};
	   const cursor = workCollection1.find(query);
			const skillData = await cursor.toArray();
			res.send(skillData);
		});

		app.get('/work/:id', async (req, res) => {
			try {
				const id = req.params.id;
				const query = { _id: new ObjectId(id) };
				const service = await workCollection1.findOne(query);
				res.send(service);
			} catch (error) {
				res.status(500).send({ error: 'Failed to fetch service' });
			}
		});
		app.post('/work', async (req, res) => {
			try {
				const data = req.body;

				const result = await workCollection1.insertOne(data);
				console.log(result);
				res.status(200).json({ data: result });
			} catch (error) {
				console.log(error);
			}
		});
		app.patch('/work/:id', async (req, res) => {
			try {
				const id = req.params.id;

				if (!ObjectId.isValid(id)) {
					return res.status(400).send({ error: 'Invalid ID format' });
				}

				const filter = { _id: new ObjectId(id) };
				const updateData = req.body;

				const updateDoc = { $set: updateData };

				const result = await workCollection1.updateOne(filter, updateDoc);

				if (result.matchedCount === 0) {
					return res.status(404).send({ error: 'SlideShownot found' });
				}

				res.send({ message: 'updated successfully', result });
			} catch (error) {
				res.status(500).send({ error: 'Failed to update service' });
			}
		});
		app.delete('/work/:id', async (req, res) => {
			try {
				const id = req.params.id;
				const query = { _id: new ObjectId(id) };

				const result = await workCollection1.deleteOne(query);

				if (result.deletedCount === 0) {
					return res.status(404).send({ error: 'Service not found' });
				}

				res.send({ message: 'Slide Show deleted successfully', result });
			} catch (error) {
				res.status(500).send({ error: 'Failed to delete service' });
			}
		});

        console.log("Server Running")

} catch (error) {
    console.log(error)
}
}
app.listen(port, () => {
	console.log(`Server is running on port ${port}`);
});
run()