# Angular Reusable Chart Component

##  Project Overview

This project implements a reusable Angular chart component that can dynamically render different chart types based on input configuration.
The component is built using Angular standalone components without any external chart libraries.

---

## Features

* Reusable ChartComponent
* Supports multiple chart types:

  * Line Chart
  * Column (Bar) Chart
  * Pie Chart
* Dynamic rendering using `chartOptions` input
* Clean and responsive UI
* Built with Angular standalone architecture
* No third-party chart libraries used

---

## Technologies Used

* Angular
* TypeScript
* SCSS
* HTML

---

##  How to Run the Project

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
ng serve
```

### 3. Open in browser

```
http://localhost:4200
```


##  Chart Types Usage

You can switch chart types by changing the `type` field in **app.ts**:

```ts
chartOptions = {
  type: 'line' // options: 'line' | 'pie' | 'column'
};
```

---

## Screenshots

Screenshots of all chart types are available in the `screenshots/` folder.

---




