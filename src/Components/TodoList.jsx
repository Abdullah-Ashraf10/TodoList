import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

import Todo from "./Todo";
import { useTodos } from "../Contexts/TodoContext";

import { useMemo, useState } from "react";

export default function TodoList() {
  const { todos, handleAddClick } = useTodos();

  const [titleInput, setTitleInput] = useState("");

  // الفلتر الافتراضي هو الكل
  const [filter, setFilter] = useState("all");

  function handleAdd() {
    handleAddClick(titleInput);
    setTitleInput("");
  }

  // تغيير الفلتر
  function handleFilterChange(event, newFilter) {
    if (newFilter !== null) {
      setFilter(newFilter);
    }
  }

  // تحديد المهام التي ستظهر
  const filteredTodos = useMemo(() => {
  return todos.filter((todo) => {
    if (filter === "completed") {
      return todo.isCompleted === true;
    }

    if (filter === "uncompleted") {
      return todo.isCompleted === false;
    }

    return true;
  });
}, [todos, filter]);

  const todosJsx = filteredTodos.map((todo) => {
    return <Todo key={todo.id} todo={todo} />;
  });

  return (
    <Container maxWidth="sm">
      <Card
        sx={{
          minWidth: 275,
          maxHeight: "80vh",
          overflow: "scroll",
        }}
      >
        <CardContent>
          <Typography variant="h2" style={{ fontWeight: "bold" }}>
            مهامي
          </Typography>

          <Divider />

          <ToggleButtonGroup
            value={filter}
            onChange={handleFilterChange}
            style={{
              direction: "ltr",
              marginTop: "30px",
            }}
            exclusive
            aria-label="todo filter"
          >
            <ToggleButton value="uncompleted">
              غير المنجز
            </ToggleButton>

            <ToggleButton value="completed">
              المنجز
            </ToggleButton>

            <ToggleButton value="all">
              الكل
            </ToggleButton>
          </ToggleButtonGroup>

          {todosJsx}

          <Grid container style={{ marginTop: "20px" }} spacing={2}>
            <Grid
              size={8}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <TextField
                label="عنوان المهمة"
                variant="outlined"
                value={titleInput}
                onChange={(e) => {
                  setTitleInput(e.target.value);
                }}
                fullWidth
              />
            </Grid>

            <Grid
              size={4}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <Button
                onClick={handleAdd}
                variant="contained"
                fullWidth
                sx={{ height: "100%" }}
                disabled ={titleInput.length == 0}
              >
                إضافة
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}