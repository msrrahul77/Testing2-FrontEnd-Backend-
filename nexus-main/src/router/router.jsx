import { createBrowserRouter } from "react-router";
import Edit from "../pages/Edit";
import RootLayout from './../Layouts/RootLayout';
import Home from "../pages/home";

export const router = createBrowserRouter([
					{
						path: '/',
						element: <RootLayout />,
						children: [
							{
								index: true, // default route "/"
								element: <Home />
							},

						]
					},
					{
						path: '/edit',
						element: <Edit />
					}
				]);
