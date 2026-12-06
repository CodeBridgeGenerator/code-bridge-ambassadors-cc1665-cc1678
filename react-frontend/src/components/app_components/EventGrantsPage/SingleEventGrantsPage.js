import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { classNames } from "primereact/utils";
import { Button } from "primereact/button";
import { TabView, TabPanel } from "primereact/tabview";
import { SplitButton } from "primereact/splitbutton";
import client from "../../../services/restClient";
import CommentsSection from "../../common/CommentsSection";
import ProjectLayout from "../../Layouts/ProjectLayout";

import { InputNumber } from 'primereact/inputnumber';

const SingleEventGrantsPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [eventId, setEventId] = useState([]);
const [organizationId, setOrganizationId] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("eventGrants")
            .get(urlParams.singleEventGrantsId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"eventId","organizationId"] }})
            .then((res) => {
                set_entity(res || {});
                const eventId = Array.isArray(res.eventId)
            ? res.eventId.map((elem) => ({ _id: elem._id, title: elem.title }))
            : res.eventId
                ? [{ _id: res.eventId._id, title: res.eventId.title }]
                : [];
        setEventId(eventId);
const organizationId = Array.isArray(res.organizationId)
            ? res.organizationId.map((elem) => ({ _id: elem._id, name: elem.name }))
            : res.organizationId
                ? [{ _id: res.organizationId._id, name: res.organizationId.name }]
                : [];
        setOrganizationId(organizationId);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "EventGrants", type: "error", message: error.message || "Failed get eventGrants" });
            });
    }, [props,urlParams.singleEventGrantsId]);


    const goBack = () => {
        navigate("/app/eventGrants");
    };

      const toggleHelpSidebar = () => {
    setHelpSidebarVisible(!isHelpSidebarVisible);
  };

  const copyPageLink = () => {
    const currentUrl = window.location.href;

    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        props.alert({
          title: "Link Copied",
          type: "success",
          message: "Page link copied to clipboard!",
        });
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
        props.alert({
          title: "Error",
          type: "error",
          message: "Failed to copy page link.",
        });
      });
  };

    const menuItems = [
        {
            label: "Copy link",
            icon: "pi pi-copy",
            command: () => copyPageLink(),
        },
        {
            label: "Help",
            icon: "pi pi-question-circle",
            command: () => toggleHelpSidebar(),
        },
    ];

    return (
        <ProjectLayout>
        <div className="col-12 flex flex-column align-items-center">
            <div className="col-12">
                <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center">
                    <Button className="p-button-text" icon="pi pi-chevron-left" onClick={() => goBack()} />
                    <h3 className="m-0">Event Grants</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>eventGrants/{urlParams.singleEventGrantsId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Grant Code</label><p className="m-0 ml-3" >{_entity?.grantCode}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Requested Amount (USD)</label><p className="m-0 ml-3" >{Number(_entity?.requestedAmountUsd)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Days Applied in Advance</label><p className="m-0 ml-3" >{Number(_entity?.appliedDaysInAdvance)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Participant Evidence Provided</label><p className="m-0" ><i id="participantEvidenceProvided" className={`pi ${_entity?.participantEvidenceProvided?"pi-check": "pi-times"}`}  ></i></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Claimable Receipts Provided</label><p className="m-0" ><i id="claimableReceiptsProvided" className={`pi ${_entity?.claimableReceiptsProvided?"pi-check": "pi-times"}`}  ></i></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Disbursement Notes</label><p className="m-0 ml-3" >{_entity?.disbursementNotes}</p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Community Event</label>
                    {eventId.map((elem) => (
                        <Link key={elem._id} to={`/communityEvents/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.title}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Partner Organization</label>
                    {organizationId.map((elem) => (
                        <Link key={elem._id} to={`/partnerOrganizations/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.name}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      


      <CommentsSection
        recordId={urlParams.singleEventGrantsId}
        user={props.user}
        alert={props.alert}
        serviceName="eventGrants"
      />
      <div
        id="rightsidebar"
        className={classNames("overlay-auto z-1 surface-overlay shadow-2 absolute right-0 w-20rem animation-duration-150 animation-ease-in-out", { "hidden" : !isHelpSidebarVisible })}
        style={{ top: "60px", height: "calc(100% - 60px)" }}
      >
        <div className="flex flex-column h-full p-4">
          <span className="text-xl font-medium text-900 mb-3">Help bar</span>
          <div className="border-2 border-dashed surface-border border-round surface-section flex-auto"></div>
        </div>
      </div>
      </div>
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

export default connect(mapState, mapDispatch)(SingleEventGrantsPage);
