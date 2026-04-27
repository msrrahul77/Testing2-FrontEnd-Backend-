/* eslint-disable no-unused-vars */
import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Edit = () => {
  const {
    register,
    handleSubmit,
    watch,

  } = useForm()

const navigate=useNavigate()
const onSubmit = data => {
	const createData = {
		text1: data.text1,
		text2: data.text2,
		imageLink: data.imageLink
	};

	console.log('Created Data', createData);

	fetch('http://localhost:8000/work', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(createData)
	})
		.then(res => res.json())
		.then(result => {
			console.log(result);
			navigate("/")
			toast.success('Data submitted successfully!');

		})
		.catch(error => {
			console.log(error);
			toast.error('Something went wrong!');
		});

	console.log({ data });
};




	return <div>
			<h1>Edit Page</h1>

			<div className="hero bg-base-200 min-h-screen">
				<div className="hero-content flex-col lg:flex-row-reverse">
					<div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
						<form onSubmit={handleSubmit(onSubmit)} className="card-body">
							<fieldset className="fieldset">
								<label className="label">Text 1</label>
								<input type="text" className="input" placeholder="Enter Text 1" {...register('text1')} />

								<label className="label">Text 2</label>
								<input type="text" className="input" placeholder="Enter Text 2" {...register('text2')} />

								<label className="label">Image Link</label>

								<input type="text" className="input" placeholder="Enter Image Link" {...register('imageLink')} />

								<button class="btn btn-primary">Button</button>
							</fieldset>
						</form>
					</div>
				</div>
			</div>
		</div>;
};

export default Edit;
