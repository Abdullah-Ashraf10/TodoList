import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import { useTodos } from "../Contexts/TodoContext";

export default function Todo({ todo }) {
  const {
    handleCheckClick,
    handleDeleteClick,
    handleUpdateClick,
  } = useTodos();

  // DELETE
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // UPDATE
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);

  const [updatedTodo, setUpdatedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  // CHECK
  function handleCheck() {
    handleCheckClick(todo.id);
  }

  // DELETE
  function handleDelete() {
    setShowDeleteDialog(true);
  }

  function handleClose() {
    setShowDeleteDialog(false);
  }

  function handleDeleteConfirm() {
    handleDeleteClick(todo.id);
    setShowDeleteDialog(false);
  }

  // UPDATE
  function handleUpdate() {
    setUpdatedTodo({
      title: todo.title,
      details: todo.details,
    });

    setShowUpdateDialog(true);
  }

  function handleUpdateClose() {
    setShowUpdateDialog(false);
  }

  function handleUpdateConfirm() {
    handleUpdateClick(todo.id, updatedTodo);
    setShowUpdateDialog(false);
  }

  return (
    <>
      {/* DELETE DIALOG */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل أنت متأكد من رغبتك في حذف المهمة؟
        </DialogTitle>

        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف بعد إتمامه
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>إغلاق</Button>

          <Button autoFocus onClick={handleDeleteConfirm}>
            نعم، قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>

      {/* UPDATE DIALOG */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleUpdateClose}
        open={showUpdateDialog}
        aria-labelledby="update-dialog-title"
      >
        <DialogTitle id="update-dialog-title">
          تعديل مهمة
        </DialogTitle>

        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="عنوان المهمة"
            fullWidth
            variant="standard"
            value={updatedTodo.title}
            onChange={(e) => {
              setUpdatedTodo({
                ...updatedTodo,
                title: e.target.value,
              });
            }}
          />

          <TextField
            margin="dense"
            label="التفاصيل"
            fullWidth
            variant="standard"
            value={updatedTodo.details}
            onChange={(e) => {
              setUpdatedTodo({
                ...updatedTodo,
                details: e.target.value,
              });
            }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleUpdateClose}>إغلاق</Button>

          <Button autoFocus onClick={handleUpdateConfirm}>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>

      {/* TODO CARD */}
      <Card
        className="todoCard"
        sx={{
          width: "100%",
          background: "#283593",
          color: "white",
          marginTop: 5,
        }}
      >
        <CardContent>
          <Grid container spacing={2} direction="row">
            {/* TODO TEXT */}
            <Grid size={8}>
              <Typography
                variant="h5"
                sx={{
                  textAlign: "right",
                  direction: "rtl",
                  textDecoration: todo.isCompleted
                    ? "line-through"
                    : "none",
                }}
              >
                {todo.title}
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  textAlign: "right",
                  direction: "rtl",
                }}
              >
                {todo.details}
              </Typography>
            </Grid>

            {/* BUTTONS */}
            <Grid
              size={4}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 1,
              }}
            >
              {/* CHECK */}
              <IconButton
                onClick={handleCheck}
                sx={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  backgroundColor: todo.isCompleted
                    ? "#8bc34a"
                    : "white",
                  border: "3px solid #8bc34a",
                }}
              >
                <CheckIcon />
              </IconButton>

              {/* UPDATE */}
              <IconButton
                onClick={handleUpdate}
                sx={{
                  color: "#1769aa",
                  backgroundColor: "white",
                  border: "3px solid #1769aa",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>

              {/* DELETE */}
              <IconButton
                className="iconButton"
                aria-label="delete"
                onClick={handleDelete}
                sx={{
                  color: "#b23c17",
                  background: "white",
                  border: "3px solid #b23c17",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}