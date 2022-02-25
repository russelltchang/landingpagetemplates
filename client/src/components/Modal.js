import React, { useState } from "react";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";

const style = {
  position: "absolute",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  height: 300,
  bgcolor: "background.paper",
  border: "none",
  boxShadow: 24,
};

const ResultModal = (props) => {
  return (
    <div>
      <Modal id="modal" open={props.open} onClose={props.close}>
        <Box sx={style}>
          {props.paid && (
            <div>
              <Typography id="modal-modal-title" variant="h6" component="h2">
                <i className="fa fa-check-circle fa-lg" aria-hidden="true"></i>
              </Typography>
              <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                Success! Your download will begin shortly.
              </Typography>
            </div>
          )}

          {props.error && (
            <div>
              <Typography id="modal-modal-title" variant="h6" component="h2">
                <i
                  className="fa fa-exclamation-circle fa-lg"
                  aria-hidden="true"
                ></i>
              </Typography>
              <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                There was an error processing payment, please try again!
              </Typography>
            </div>
          )}
        </Box>
      </Modal>
    </div>
  );
};

export default ResultModal;
