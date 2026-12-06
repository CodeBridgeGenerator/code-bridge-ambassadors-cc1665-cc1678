import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SinglePartnerOrganizationsPage from "../components/app_components/PartnerOrganizationsPage/SinglePartnerOrganizationsPage";
import PartnerOrganizationProjectLayoutPage from "../components/app_components/PartnerOrganizationsPage/PartnerOrganizationProjectLayoutPage";
import SingleAmbassadorsPage from "../components/app_components/AmbassadorsPage/SingleAmbassadorsPage";
import AmbassadorProjectLayoutPage from "../components/app_components/AmbassadorsPage/AmbassadorProjectLayoutPage";
import SingleCommunityEventsPage from "../components/app_components/CommunityEventsPage/SingleCommunityEventsPage";
import CommunityEventProjectLayoutPage from "../components/app_components/CommunityEventsPage/CommunityEventProjectLayoutPage";
import SingleEventGrantsPage from "../components/app_components/EventGrantsPage/SingleEventGrantsPage";
import EventGrantProjectLayoutPage from "../components/app_components/EventGrantsPage/EventGrantProjectLayoutPage";
import SingleLicenseEnrollmentsPage from "../components/app_components/LicenseEnrollmentsPage/SingleLicenseEnrollmentsPage";
import LicenseEnrollmentProjectLayoutPage from "../components/app_components/LicenseEnrollmentsPage/LicenseEnrollmentProjectLayoutPage";
import SingleSponsorshipsPage from "../components/app_components/SponsorshipsPage/SingleSponsorshipsPage";
import SponsorshipProjectLayoutPage from "../components/app_components/SponsorshipsPage/SponsorshipProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/partnerOrganizations/:singlePartnerOrganizationsId" exact element={<SinglePartnerOrganizationsPage />} />
<Route path="/partnerOrganizations" exact element={<PartnerOrganizationProjectLayoutPage />} />
<Route path="/ambassadors/:singleAmbassadorsId" exact element={<SingleAmbassadorsPage />} />
<Route path="/ambassadors" exact element={<AmbassadorProjectLayoutPage />} />
<Route path="/communityEvents/:singleCommunityEventsId" exact element={<SingleCommunityEventsPage />} />
<Route path="/communityEvents" exact element={<CommunityEventProjectLayoutPage />} />
<Route path="/eventGrants/:singleEventGrantsId" exact element={<SingleEventGrantsPage />} />
<Route path="/eventGrants" exact element={<EventGrantProjectLayoutPage />} />
<Route path="/licenseEnrollments/:singleLicenseEnrollmentsId" exact element={<SingleLicenseEnrollmentsPage />} />
<Route path="/licenseEnrollments" exact element={<LicenseEnrollmentProjectLayoutPage />} />
<Route path="/sponsorships/:singleSponsorshipsId" exact element={<SingleSponsorshipsPage />} />
<Route path="/sponsorships" exact element={<SponsorshipProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
