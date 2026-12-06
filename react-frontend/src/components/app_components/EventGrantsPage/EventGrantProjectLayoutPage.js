import React from "react";
import ProjectLayout from "../../Layouts/ProjectLayout";
import { connect } from "react-redux";
import EventGrantsPage from "./EventGrantsPage";

const EventGrantProjectLayoutPage = (props) => {
  return (
    <ProjectLayout>
      <EventGrantsPage />
    </ProjectLayout>
  );
};

const mapState = (state) => {
  const { user, isLoggedIn } = state.auth;
  return { user, isLoggedIn };
};

const mapDispatch = (dispatch) => ({
  alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(EventGrantProjectLayoutPage);