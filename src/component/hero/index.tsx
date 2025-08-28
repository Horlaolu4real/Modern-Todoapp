"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTodoStore } from "@/store/useTodoStore";
import hero from "../../../public/todoimage.jpg";
import ThemeToggle from "../themeToggle";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";

const HeroTodoApp = () => {
  const todos = useTodoStore((state) => state.todos);
  const fetchTodos = useTodoStore((state) => state.fetchTodos);
  const addTodo = useTodoStore((state) => state.addTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const filters = useTodoStore((state) => state.filter);
  const clearTodos = useTodoStore((state) => state.clearCompleted);
  const setFilters = useTodoStore((state) => state.setFilter);
  const reorderTodos = useTodoStore((state) => state.reorderTodos);

  const [input, setInput] = useState<string>("");

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      addTodo(input);
      setInput("");
    }
  };
  const filtersOption = todos.filter((e) => {
    if (filters === "active") return !e.completed;
    if (filters === "completed") return e.completed;
    return true; // for "all"
  });
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    reorderTodos(result.source.index, result.destination.index);
  };

  return (
    <div className="relative w-full lg:max-w-[1440px] h-[400px] lg:mx-auto">
      <Image
        src={hero}
        alt="hero"
        fill
        className="object-cover w-full h-full sm:w-full"
      />
      <div className="absolute inset-0 w-full h-full ">
        <div className="absolute inset-0 flex flex-col items-center justify-start py-8 px-8 md:py-16 md:px-8">
          <div className="flex w-full max-w-[500px] flex-col items-center gap-2 ">
            <div className=" justify-between w-full max-w-[500px] flex items-center">
              <h1 className="font-Inter text-[var(--foreground])] text-600 text-xl md:text-3xl sm:text-2xl">
                TodoList
              </h1>
              <ThemeToggle />
            </div>

            <div className="flex flex-col gap-4 w-full max-w text-[var(..foreground)] font-[Lato]">
              <form action="" onSubmit={handleSubmit}>
                <input
                  type="text"
                  onChange={(e) => setInput(e.target.value)}
                  value={input}
                  placeholder="create a new todo value"
                  className="rounded p-4 bg-[var(--background)] text-[var(--foreground)] border-0 outline-0  w-full"
                />
              </form>
              <div className="bg-[var(--background)] text-[var(--foreground)] rounded shadow-md">
                <DragDropContext onDragEnd={handleDragEnd}>
                  <Droppable droppableId="todos">
                    {(provided) => (
                      <ul {...provided.droppableProps} ref={provided.innerRef}>
                        {filtersOption.length === 0 && (
                          <li className=" font-[Inter] text-4 text-center text-gray-400">
                            No Todos
                          </li>
                        )}
                        {filtersOption.map((todo, index) => (
                          <Draggable
                            key={todo.id}
                            draggableId={todo.id.toString()}
                            index={index}
                          >
                            {(provided) => (
                              <li
                                className="flex justify-between items-center p-4 border-b-2 border-[#f2f2f2]"
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <div>{todo.text}</div>
                                <button
                                  className="bg-transparent"
                                  onClick={() => deleteTodo(todo.id)}
                                >
                                  X
                                </button>
                              </li>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </ul>
                    )}
                  </Droppable>
                </DragDropContext>
                <div className="flex text-[var(--accent)] flex-col items-center lg:flex-row lg:p-6 justify-between  px-4">
                  <span>
                    {todos.filter((t) => !t.completed).length}Items left
                  </span>
                  <div className="flex justify-center items-center gap-[4px]">
                    <button
                      onClick={() => setFilters("all")}
                      className="font-[Inter] text-[16px]"
                    >
                      All
                    </button>
                    <button
                      onClick={() => setFilters("active")}
                      className="font-[Inter] text-[16px]"
                    >
                      Active
                    </button>
                    <button
                      onClick={() => setFilters("completed")}
                      className="font-[Inter] text-[16px]"
                    >
                      Completed
                    </button>
                  </div>
                  <button
                    onClick={clearTodos}
                    className="font-[Inter] text-[16px]"
                  >
                    Clear Completed
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroTodoApp;
