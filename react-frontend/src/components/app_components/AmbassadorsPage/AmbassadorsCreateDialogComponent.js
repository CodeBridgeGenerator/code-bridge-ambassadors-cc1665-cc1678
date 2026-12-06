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
import { Chips } from "primereact/chips";
const trainingStatusOptions = [];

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

const AmbassadorsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [organizationId, setOrganizationId] = useState([])
const [userId, setUserId] = useState([])

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [organizationId,userId], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
          
            if (_.isEmpty(_entity?.fullName)) {
                error["fullName"] = `Full Name field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.email)) {
                error["email"] = `Email field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.organizationId)) {
                error["organizationId"] = `Partner Organization field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.trainingStatus)) {
                error["trainingStatus"] = `Training Status field is required`;
                ret = false;
            }
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            fullName: _entity?.fullName,email: _entity?.email,organizationId: _entity?.organizationId?._id,userId: _entity?.userId?._id,trainingStatus: _entity?.trainingStatus,lmsUrl: _entity?.lmsUrl,activePillars: _entity?.activePillars,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("ambassadors").create(_data);
        const eagerResult = await client
            .service("ambassadors")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "organizationId",
                    service : "partnerOrganizations",
                    select:["name"]},{
                    path : "userId",
                    service : "users",
                    select:["email"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Ambassadors updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Ambassadors" });
        }
        setLoading(false);
    };

    

    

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

useEffect(() => {
                    // on mount users
                    client
                        .service("users")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleUsersId } })
                        .then((res) => {
                            setUserId(res.data.map((e) => { return { name: e['email'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Users", type: "error", message: error.message || "Failed get users" });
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

    const organizationIdOptions = organizationId.map((elem) => ({ name: elem.name, value: elem.value }));
const userIdOptions = userId.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create Ambassadors" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="ambassadors-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="fullName">Full Name:</label>
                <InputText id="fullName" className="w-full mb-3 p-inputtext-sm" value={_entity?.fullName} onChange={(e) => setValByKey("fullName", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["fullName"]) ? (
              <p className="m-0" key="error-fullName">
                {error["fullName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="email">Email:</label>
                <InputText id="email" className="w-full mb-3 p-inputtext-sm" value={_entity?.email} onChange={(e) => setValByKey("email", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["email"]) ? (
              <p className="m-0" key="error-email">
                {error["email"]}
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
                <label htmlFor="userId">User Account:</label>
                <Dropdown id="userId" value={_entity?.userId?._id} optionLabel="name" optionValue="value" options={userIdOptions} onChange={(e) => setValByKey("userId", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["userId"]) ? (
              <p className="m-0" key="error-userId">
                {error["userId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="trainingStatus">Training Status:</label>
                <Dropdown id="trainingStatus" value={_entity?.trainingStatus} options={trainingStatusOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("trainingStatus", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["trainingStatus"]) ? (
              <p className="m-0" key="error-trainingStatus">
                {error["trainingStatus"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="lmsUrl">LMS Portal URL:</label>
                <InputText id="lmsUrl" className="w-full mb-3 p-inputtext-sm" value={_entity?.lmsUrl} onChange={(e) => setValByKey("lmsUrl", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["lmsUrl"]) ? (
              <p className="m-0" key="error-lmsUrl">
                {error["lmsUrl"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="activePillars">Active Program Pillars:</label>
                <Chips id="activePillars" className="w-full mb-3" value={_entity?.activePillars} onChange={(e) => setValByKey("activePillars", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["activePillars"]) ? (
              <p className="m-0" key="error-activePillars">
                {error["activePillars"]}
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

export default connect(mapState, mapDispatch)(AmbassadorsCreateDialogComponent);
