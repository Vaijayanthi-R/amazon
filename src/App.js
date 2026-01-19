// import Nav from "./components/Nav";
// import Home from "./components/Home";
// import Footer from "./components/Footer";
// import About from "./components/About";
// import Service from "./components/Service"
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';


// function App() {
//   return (
//     <>
//       <Nav />
//       <Home />
//       <About />
//       <Service />
//       <Footer />
//     </>
//   );
// }

// export default App;




// import "./App.css";
// import { useState } from "react";
// import { Task } from "./Task";

// function App() {
//   const [todoList, setTodoList] = useState([]);
//   const [newTask, setNewTask] = useState("");

//   const handleChange = (event) => {
//     setNewTask(event.target.value);
//   };

//   const addTask = () => {
//     const task = {
//       id: todoList.length === 0 ? 1 : todoList[todoList.length - 1].id + 1,
//       taskName: newTask,
//       completed: false,
//     };
//     setTodoList(task.taskName !== "" ? [...todoList, task] : todoList);
//   };

//   const deleteTask = (id) => {
//     setTodoList(todoList.filter((task) => task.id !== id));
//   };

//   const completeTask = (id) => {
//     setTodoList(
//       todoList.map((task) => {
//         if (task.id === id) {
//           return { ...task, completed: true };
//         } else {
//           return task;
//         }
//       })
//     );
//   };

//   return (
//     <div className="App">
//       <div className="addTask">
//         <input onChange={handleChange} />
//         <button onClick={addTask}> Add Task</button>
//       </div>
//       <div className="list">
//         {todoList.map((task) => {
//           return (
//             <Task
//               taskName={task.taskName}
//               id={task.id}
//               completed={task.completed}
//               deleteTask={deleteTask}
//               completeTask={completeTask}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default App;


// import React, { Suspense, lazy } from "react";
// import 'bootstrap/dist/css/bootstrap.min.css';

// const Nav = lazy(() => import("./components/Nav"));
// const Home = lazy(() => import("./components/Home"));
// const About = lazy(() => import("./components/About"));
// const Service = lazy(() => import("./components/Service"));
// const Footer = lazy(() => import("./components/Footer"));

// function App() {
//   return (
//     <Suspense fallback={<h3 style={{textAlign:"center"}}>Loading...</h3>}>
//       <Nav />
//       <Home />
//       <About />
//       <Service />
//       <Footer />
//     </Suspense>
//   );
// }

// export default App;
// import Nav from "./components/Nav";
// import Home from "./components/Home";
// import About from "./components/About";
// import Service from "./components/Service";
// import Footer from "./components/Footer";
// import "bootstrap/dist/css/bootstrap.min.css";

// function App() {
//   return (
//     <>
//       <Nav />
//       <Home />
//       <About />
//       <Service />
//       <Footer />
//     </>
//   );
// }

// export default App;


// import { useState } from "react";
// import Nav from "./components/Nav";
// import Home from "./components/Home";
// import Footer from "./components/Footer";
// import { CartProvider } from "./context/CartContext";
// import "bootstrap/dist/css/bootstrap.min.css";

// function App() {
//   const [search, setSearch] = useState("");

//   return (
//     <CartProvider>
//       <Nav search={search} setSearch={setSearch} />
//       <Home search={search} />
//       <Footer />
//     </CartProvider>
//   );
// }

// export default App;




// import { useState } from 'react';

// function Square({ value, onSquareClick }) {
//   return (
//     <button className="square" onClick={onSquareClick}>
//       {value}
//     </button>
//   );
// }

// function Board({ xIsNext, squares, onPlay }) {
//   function handleClick(i) {
//     if (calculateWinner(squares) || squares[i]) {
//       return;
//     }
//     const nextSquares = squares.slice();
//     if (xIsNext) {
//       nextSquares[i] = 'X';
//     } else {
//       nextSquares[i] = 'O';
//     }
//     onPlay(nextSquares);
//   }

//   const winner = calculateWinner(squares);
//   let status;
//   if (winner) {
//     status = 'Winner: ' + winner;
//   } else {
//     status = 'Next player: ' + (xIsNext ? 'X' : 'O');
//   }

//   return (
//     <>
//       <div className="status">{status}</div>
//       <div className="board-row">
//         <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
//         <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
//         <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
//       </div>
//       <div className="board-row">
//         <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
//         <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
//         <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
//       </div>
//       <div className="board-row">
//         <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
//         <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
//         <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
//       </div>
//     </>
//   );
// }

// export default function Game() {
//   const [history, setHistory] = useState([Array(9).fill(null)]);
//   const [currentMove, setCurrentMove] = useState(0);
//   const xIsNext = currentMove % 2 === 0;
//   const currentSquares = history[currentMove];

//   function handlePlay(nextSquares) {
//     const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
//     setHistory(nextHistory);
//     setCurrentMove(nextHistory.length - 1);
//   }

//   function jumpTo(nextMove) {
//     setCurrentMove(nextMove);
//   }

//   const moves = history.map((squares, move) => {
//     let description;
//     if (move > 0) {
//       description = 'Go to move #' + move;
//     } else {
//       description = 'Go to game start';
//     }
//     return (
//       <li key={move}>
//         <button onClick={() => jumpTo(move)}>{description}</button>
//       </li>
//     );
//   });

//   return (
//     <div className="game">
//       <div className="game-board">
//         <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
//       </div>
//       <div className="game-info">
//         <ol>{moves}</ol>
//       </div>
//     </div>
//   );
// }

// function calculateWinner(squares) {
//   const lines = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 3, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 4, 8],
//     [2, 4, 6],
//   ];
//   for (let i = 0; i < lines.length; i++) {
//     const [a, b, c] = lines[i];
//     if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
//       return squares[a];
//     }
//   }
//   return null;
// }

// import Nav from "./components/Nav";
// import Home from "./components/Home";
// import Service from "./components/Service";
// import { CartProvider } from "./context/CartContext";

// function App() {
//   return (
//     <CartProvider>
//       <Nav />
//       <Home />
//       <Service />
//     </CartProvider>
//   );
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Nav from "./components/Nav";
// import Products from "./pages/Products"; // ✅ correct path
// import Cart from "./pages/Cart";
// import Checkout from "./pages/Checkout";
// import { CartProvider } from "./context/CartContext";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     <CartProvider>
//       <Router>
//         <Nav />
//         <Routes>
//           <Route path="/" element={<Products />} />  {/* Home page = Products */}
//           <Route path="/products" element={<Products />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/checkout" element={<Checkout />} />
//         </Routes>
//         <Footer />
//       </Router>
//     </CartProvider>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Nav from "./components/Nav";
import { CartProvider } from "./context/CartContext";
import Footer from "./components/Footer";

// Lazy-loaded pages
const Products = lazy(() => import("./pages/Products"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));

function App() {
  return (
    <CartProvider>
      <Router>
        <Nav />

        <Suspense fallback={<h2 style={{ padding: 20 }}>Loading...</h2>}>
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </Suspense>

        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;


