import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Checkbox } from "primereact/checkbox";
import { InputTextarea } from "primereact/inputtextarea";
const statusOptions = [];

const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const EventGrantsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [eventId, setEventId] = useState([])
const [organizationId, setOrganizationId] = useState([])

    useEffect(() => {
        let init  = {participantEvidenceProvided: false,claimableReceiptsProvided: false};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [eventId,organizationId], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
          
            if (_.isEmpty(_entity?.grantCode)) {
                error["grantCode"] = `Grant Code field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.eventId)) {
                error["eventId"] = `Community Event field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.organizationId)) {
                error["organizationId"] = `Partner Organization field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.requestedAmountUsd)) {
                error["requestedAmountUsd"] = `Requested Amount (USD) field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.appliedDaysInAdvance)) {
                error["appliedDaysInAdvance"] = `Days Applied in Advance field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.status)) {
                error["status"] = `Grant Status field is required`;
                ret = false;
            }
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            grantCode: _entity?.grantCode,eventId: _entity?.eventId?._id,organizationId: _entity?.organizationId?._id,requestedAmountUsd: _entity?.requestedAmountUsd,appliedDaysInAdvance: _entity?.appliedDaysInAdvance,status: _entity?.status,participantEvidenceProvided: _entity?.participantEvidenceProvided || false,claimableReceiptsProvided: _entity?.claimableReceiptsProvided || false,disbursementNotes: _entity?.disbursementNotes,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("eventGrants").create(_data);
        const eagerResult = await client
            .service("eventGrants")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "eventId",
                    service : "communityEvents",
                    select:["title"]},{
                    path : "organizationId",
                    service : "partnerOrganizations",
                    select:["name"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Event Grants updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Event Grants" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount communityEvents
                    client
                        .service("communityEvents")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCommunityEventsId } })
                        .then((res) => {
                            setEventId(res.data.map((e) => { return { name: e['title'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "CommunityEvents", type: "error", message: error.message || "Failed get communityEvents" });
                        });
                }, []);

useEffect(() => {
                    // on mount partnerOrganizations
                    client
                        .service("partnerOrganizations")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singlePartnerOrganizationsId } })
                        .then((res) => {
                            setOrganizationId(res.data.map((e) => { return { name: e['name'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "PartnerOrganizations", type: "error", message: error.message || "Failed get partnerOrganizations" });
                        });
                }, []);

    
    
    

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    const eventIdOptions = eventId.map((elem) => ({ name: elem.name, value: elem.value }));
const organizationIdOptions = organizationId.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create Event Grants" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="eventGrants-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="grantCode">Grant Code:</label>
                <InputText id="grantCode" className="w-full mb-3 p-inputtext-sm" value={_entity?.grantCode} onChange={(e) => setValByKey("grantCode", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["grantCode"]) ? (
              <p className="m-0" key="error-grantCode">
                {error["grantCode"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="eventId">Community Event:</label>
                <Dropdown id="eventId" value={_entity?.eventId?._id} optionLabel="name" optionValue="value" options={eventIdOptions} onChange={(e) => setValByKey("eventId", {_id : e.value})}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["eventId"]) ? (
              <p className="m-0" key="error-eventId">
                {error["eventId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="organizationId">Partner Organization:</label>
                <Dropdown id="organizationId" value={_entity?.organizationId?._id} optionLabel="name" optionValue="value" options={organizationIdOptions} onChange={(e) => setValByKey("organizationId", {_id : e.value})}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["organizationId"]) ? (
              <p className="m-0" key="error-organizationId">
                {error["organizationId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="requestedAmountUsd">Requested Amount (USD):</label>
                <InputNumber tooltip="Use only numbers" id="requestedAmountUsd" className="w-full mb-3 p-inputtext-sm" value={_entity?.requestedAmountUsd} onValueChange={(e) => setValByKey("requestedAmountUsd", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["requestedAmountUsd"]) ? (
              <p className="m-0" key="error-requestedAmountUsd">
                {error["requestedAmountUsd"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="appliedDaysInAdvance">Days Applied in Advance:</label>
                <InputNumber tooltip="Use only numbers" id="appliedDaysInAdvance" className="w-full mb-3 p-inputtext-sm" value={_entity?.appliedDaysInAdvance} onValueChange={(e) => setValByKey("appliedDaysInAdvance", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["appliedDaysInAdvance"]) ? (
              <p className="m-0" key="error-appliedDaysInAdvance">
                {error["appliedDaysInAdvance"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="status">Grant Status:</label>
                <Dropdown id="status" value={_entity?.status} options={statusOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("status", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["status"]) ? (
              <p className="m-0" key="error-status">
                {error["status"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="participantEvidenceProvided">Participant Evidence Provided:</label>
                <Checkbox id="participantEvidenceProvided" className="ml-3" checked={_entity?.participantEvidenceProvided} onChange={(e) => setValByKey("participantEvidenceProvided", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["participantEvidenceProvided"]) ? (
              <p className="m-0" key="error-participantEvidenceProvided">
                {error["participantEvidenceProvided"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="claimableReceiptsProvided">Claimable Receipts Provided:</label>
                <Checkbox id="claimableReceiptsProvided" className="ml-3" checked={_entity?.claimableReceiptsProvided} onChange={(e) => setValByKey("claimableReceiptsProvided", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["claimableReceiptsProvided"]) ? (
              <p className="m-0" key="error-claimableReceiptsProvided">
                {error["claimableReceiptsProvided"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="disbursementNotes">Disbursement Notes:</label>
                <InputTextarea id="disbursementNotes" rows={5} cols={30} value={_entity?.disbursementNotes} onChange={ (e) => setValByKey("disbursementNotes", e.target.value)} autoResize  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["disbursementNotes"]) ? (
              <p className="m-0" key="error-disbursementNotes">
                {error["disbursementNotes"]}
              </p>
            ) : null}
          </small>
            </div>
            <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(EventGrantsCreateDialogComponent);
