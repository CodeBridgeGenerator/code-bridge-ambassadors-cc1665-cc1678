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
import { Checkbox } from "primereact/checkbox";
const licenseTierOptions = [];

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

const LicenseEnrollmentsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [organizationId, setOrganizationId] = useState([])
const [ambassadorId, setAmbassadorId] = useState([])

    useEffect(() => {
        let init  = {discountEligible: false};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [organizationId,ambassadorId], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
          
            if (_.isEmpty(_entity?.learnerName)) {
                error["learnerName"] = `Learner Name field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.licenseTier)) {
                error["licenseTier"] = `License Tier field is required`;
                ret = false;
            }
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            learnerName: _entity?.learnerName,learnerEmail: _entity?.learnerEmail,organizationId: _entity?.organizationId?._id,ambassadorId: _entity?.ambassadorId?._id,licenseTier: _entity?.licenseTier,discountEligible: _entity?.discountEligible || false,lmsCourseUrl: _entity?.lmsCourseUrl,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("licenseEnrollments").create(_data);
        const eagerResult = await client
            .service("licenseEnrollments")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "organizationId",
                    service : "partnerOrganizations",
                    select:["name"]},{
                    path : "ambassadorId",
                    service : "ambassadors",
                    select:["fullName"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info License Enrollments updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in License Enrollments" });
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
                    // on mount ambassadors
                    client
                        .service("ambassadors")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleAmbassadorsId } })
                        .then((res) => {
                            setAmbassadorId(res.data.map((e) => { return { name: e['fullName'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Ambassadors", type: "error", message: error.message || "Failed get ambassadors" });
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
const ambassadorIdOptions = ambassadorId.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create License Enrollments" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="licenseEnrollments-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="learnerName">Learner Name:</label>
                <InputText id="learnerName" className="w-full mb-3 p-inputtext-sm" value={_entity?.learnerName} onChange={(e) => setValByKey("learnerName", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["learnerName"]) ? (
              <p className="m-0" key="error-learnerName">
                {error["learnerName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="learnerEmail">Learner Email:</label>
                <InputText id="learnerEmail" className="w-full mb-3 p-inputtext-sm" value={_entity?.learnerEmail} onChange={(e) => setValByKey("learnerEmail", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["learnerEmail"]) ? (
              <p className="m-0" key="error-learnerEmail">
                {error["learnerEmail"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="organizationId">Partner Organization:</label>
                <Dropdown id="organizationId" value={_entity?.organizationId?._id} optionLabel="name" optionValue="value" options={organizationIdOptions} onChange={(e) => setValByKey("organizationId", {_id : e.value})}  />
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
                <label htmlFor="ambassadorId">Ambassador:</label>
                <Dropdown id="ambassadorId" value={_entity?.ambassadorId?._id} optionLabel="name" optionValue="value" options={ambassadorIdOptions} onChange={(e) => setValByKey("ambassadorId", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["ambassadorId"]) ? (
              <p className="m-0" key="error-ambassadorId">
                {error["ambassadorId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="licenseTier">License Tier:</label>
                <Dropdown id="licenseTier" value={_entity?.licenseTier} options={licenseTierOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("licenseTier", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["licenseTier"]) ? (
              <p className="m-0" key="error-licenseTier">
                {error["licenseTier"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="discountEligible">Discount Eligible:</label>
                <Checkbox id="discountEligible" className="ml-3" checked={_entity?.discountEligible} onChange={(e) => setValByKey("discountEligible", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["discountEligible"]) ? (
              <p className="m-0" key="error-discountEligible">
                {error["discountEligible"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="lmsCourseUrl">LMS Course URL:</label>
                <InputText id="lmsCourseUrl" className="w-full mb-3 p-inputtext-sm" value={_entity?.lmsCourseUrl} onChange={(e) => setValByKey("lmsCourseUrl", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["lmsCourseUrl"]) ? (
              <p className="m-0" key="error-lmsCourseUrl">
                {error["lmsCourseUrl"]}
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

export default connect(mapState, mapDispatch)(LicenseEnrollmentsCreateDialogComponent);
