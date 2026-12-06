import React from "react";
import ProjectLayout from "../../Layouts/ProjectLayout";
import { connect } from "react-redux";
import CommunityEventsPage from "./CommunityEventsPage";

const CommunityEventProjectLayoutPage = (props) => {
  return (
    <ProjectLayout>
      <CommunityEventsPage />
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

export default connect(mapState, mapDispatch)(CommunityEventProjectLayoutPage);