// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import Card from "./MessageCard"
import React from 'react'

function App() {
 
          return(
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Card title="WELCOME"/>
              <Card message="This is the first message card"/>
              <Card title="Reminder"/>
              <Card message="Don't forget to complete your assignment"/>
              <Card title="Update"/>
              <Card message="React project submission is due tomorrow"/>
              <Card title="Congrats!"/>
              <Card message="You successfully built your first reusable component"/>
            </div>
          )
 
}

export default App
