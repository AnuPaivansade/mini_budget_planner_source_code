# Mini Budget Planner

## Overview
This project was created as a practical assignment during a third-year course on React Native development in the Degree Programme in Business Information Technology. The goal was to apply the concepts covered during the course and build a self-initiated mobile application from scratch.

The application is a lightweight mobile budget app with a deliberately limited feature set. The project idea was inspired by my own everyday use of commercial budgeting applications. Since personal finance tracking is something I actively engage with, I wanted to explore whether I could recreate a simplified version of a similar concept using React Native. Choosing a familiar and personally relevant use case helped me focus on understanding mobile-specific development patterns rather than the problem domain itself.

During the course, the focus was on React Native application development rather than React fundamentals, which had already been covered earlier through web-based React studies. In addition to core React Native concepts, the course introduced tools and technologies such as Expo device components, React Native Paper, server-side rendering, and React Context API for state management.

This project was implemented using React Native, React Native Paper, Expo’s Camera component, and a local SQLite database for data persistence. Due to the limited scope of the assignment, server-side rendering and React Context API were not utilized in the final implementation. The application UI is currently available in Finnish.

Watch demo video: https://youtu.be/U7R_h6_xuss

## Features
- Users can create a personal monthly budget to track their expenses:
  - Define a budget for the current month.
  - Allocate budget limits per spending category.

- Users can record expenses related to the active monthly budget:
  - Add individual expenses and assign them to a category.
  - Optionally attach an image to an expense (e.g. a photo of a receipt).

- The application provides a category-based budget overview:
  - Displays remaining budget per category.
  - Helps users monitor spending throughout the month.

- All budget and expense data is stored locally on the device:
  - Data is persisted using a local SQLite database.
  - For development purposes, the database is reset on each app restart. A production version would preserve user data across sessions.


## Technologies
- **React & React Hooks** – for managing component logic and state using hooks such as useState and useEffect
- **React Native** – for building the mobile application using native components
- **TypeScript** – programming languages for frontend logic
- **React Native Paper**– for UI components and styling
- **Global styling** – applied through a shared CSS-styling file
- **Expo Camera** – for capturing images to attach to expenses
- **Expo SQLite** – used for local data storage, with asynchronous queries to ensure smooth UI performance
- **date-fns** – for handling and formatting dates
- **JSON** – used for hard-coded expense categories within the application

## My Role
I was responsible for the full implementation of the application, including logic, UI structure and deployment.

## What I learned
Through developing this application, I was able to apply skills learned during the course to building a mobile application with React Native. I gained hands-on experience with new tools and techniques, such as Expo SQLite for managing multiple database tables, global styling across the application, and leveraging React Native Paper for consistent UI components.

This project also helped me improve my understanding of project structure and maintainability. Compared to my first-year final project, where styles, types, logic, and UI elements were mixed within the same files, this application has a clearer directory structure under src/, with separate folders for components, data, database logic, screens, styles, and types.

While I was able to apply the conceptual structure of the course material, debugging and troubleshooting often required consulting online resources and experimenting with code to find effective solutions. Additionally, I focused on creating a coherent and user-friendly mobile interface, applying my understanding of layout and visual consistency to achieve a polished appearance.

## Ideas for Further Development
There are several areas where the application could be further developed to enhance functionality, usability, and maintainability:

- Enable adding and managing budgets for multiple months, instead of limiting the application to the current month only.

- Allow users to create custom expense and budget categories to better tailor the app to individual needs.

- Introduce charts and reports to provide visual insights into spending patterns and budget utilization.

- Utilize React Context API or other state management solutions to improve data flow and app scalability.

- Address usability issues in the interface, such as ensuring all input fields remain visible when the numeric keyboard is open on budget entry screens.


