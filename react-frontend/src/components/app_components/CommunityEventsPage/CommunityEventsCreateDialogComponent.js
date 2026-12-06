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
import { Calendar } from "primereact/calendar";
import { InputNumber } from "primereact/inputnumber";
import { InputTextarea } from "primereact/inputtextarea";
const pillarOptions = [];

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

const CommunityEventsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [organizerId, setOrganizerId] = useState([])
const [leadAmbassadorId, setLeadAmbassadorId] = useState([])

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [organizerId,leadAmbassadorId], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
          
            if (_.isEmpty(_entity?.title)) {
                error["title"] = `Event Title field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.pillar)) {
                error["pillar"] = `Program Pillar field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.organizerId)) {
                error["organizerId"] = `Partner Organization field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.region)) {
                error["region"] = `Region field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.eventDate)) {
                error["eventDate"] = `Event Date field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.expectedAttendance)) {
                error["expectedAttendance"] = `Expected Attendance field is required`;
                ret = false;
            }
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            title: _entity?.title,pillar: _entity?.pillar,organizerId: _entity?.organizerId?._id,leadAmbassadorId: _entity?.leadAmbassadorId?._id,region: _entity?.region,eventDate: _entity?.eventDate,expectedAttendance: _entity?.expectedAttendance,actualAttendance: _entity?.actualAttendance,estimatedCostUsd: _entity?.estimatedCostUsd,socialImpactSummary: _entity?.socialImpactSummary,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("communityEvents").create(_data);
        const eagerResult = await client
            .service("communityEvents")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "organizerId",
                    service : "partnerOrganizations",
                    select:["name"]},{
                    path : "leadAmbassadorId",
                    service : "ambassadors",
                    select:["fullName"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Community Events updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Community Events" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount partnerOrganizations
                    client
                        .service("partnerOrganizations")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singlePartnerOrganizationsId } })
                        .then((res) => {
                            setOrganizerId(res.data.map((e) => { return { name: e['name'], value: e._id }}));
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
                            setLeadAmbassadorId(res.data.map((e) => { return { name: e['fullName'], value: e._id }}));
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

    const organizerIdOptions = organizerId.map((elem) => ({ name: elem.name, value: elem.value }));
const leadAmbassadorIdOptions = leadAmbassadorId.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create Community Events" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="communityEvents-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="title">Event Title:</label>
                <InputText id="title" className="w-full mb-3 p-inputtext-sm" value={_entity?.title} onChange={(e) => setValByKey("title", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["title"]) ? (
              <p className="m-0" key="error-title">
                {error["title"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="pillar">Program Pillar:</label>
                <Dropdown id="pillar" value={_entity?.pillar} options={pillarOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("pillar", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["pillar"]) ? (
              <p className="m-0" key="error-pillar">
                {error["pillar"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="organizerId">Partner Organization:</label>
                <Dropdown id="organizerId" value={_entity?.organizerId?._id} optionLabel="name" optionValue="value" options={organizerIdOptions} onChange={(e) => setValByKey("organizerId", {_id : e.value})}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["organizerId"]) ? (
              <p className="m-0" key="error-organizerId">
                {error["organizerId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="leadAmbassadorId">Lead Ambassador:</label>
                <Dropdown id="leadAmbassadorId" value={_entity?.leadAmbassadorId?._id} optionLabel="name" optionValue="value" options={leadAmbassadorIdOptions} onChange={(e) => setValByKey("leadAmbassadorId", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["leadAmbassadorId"]) ? (
              <p className="m-0" key="error-leadAmbassadorId">
                {error["leadAmbassadorId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="region">Region:</label>
                <InputText id="region" className="w-full mb-3 p-inputtext-sm" value={_entity?.region} onChange={(e) => setValByKey("region", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["region"]) ? (
              <p className="m-0" key="error-region">
                {error["region"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="eventDate">Event Date:</label>
                <Calendar id="eventDate"  value={_entity?.eventDate ? new Date(_entity?.eventDate) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("eventDate", new Date(e.value))} showIcon showButtonBar  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["eventDate"]) ? (
              <p className="m-0" key="error-eventDate">
                {error["eventDate"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="expectedAttendance">Expected Attendance:</label>
                <InputNumber tooltip="Use only numbers" id="expectedAttendance" className="w-full mb-3 p-inputtext-sm" value={_entity?.expectedAttendance} onValueChange={(e) => setValByKey("expectedAttendance", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["expectedAttendance"]) ? (
              <p className="m-0" key="error-expectedAttendance">
                {error["expectedAttendance"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="actualAttendance">Actual Attendance:</label>
                <InputNumber tooltip="Use only numbers" id="actualAttendance" className="w-full mb-3 p-inputtext-sm" value={_entity?.actualAttendance} onValueChange={(e) => setValByKey("actualAttendance", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["actualAttendance"]) ? (
              <p className="m-0" key="error-actualAttendance">
                {error["actualAttendance"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="estimatedCostUsd">Estimated Cost (USD):</label>
                <InputNumber tooltip="Use only numbers" id="estimatedCostUsd" className="w-full mb-3 p-inputtext-sm" value={_entity?.estimatedCostUsd} onValueChange={(e) => setValByKey("estimatedCostUsd", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["estimatedCostUsd"]) ? (
              <p className="m-0" key="error-estimatedCostUsd">
                {error["estimatedCostUsd"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="socialImpactSummary">Social Impact and Coverage:</label>
                <InputTextarea id="socialImpactSummary" rows={5} cols={30} value={_entity?.socialImpactSummary} onChange={ (e) => setValByKey("socialImpactSummary", e.target.value)} autoResize  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["socialImpactSummary"]) ? (
              <p className="m-0" key="error-socialImpactSummary">
                {error["socialImpactSummary"]}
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

export default connect(mapState, mapDispatch)(CommunityEventsCreateDialogComponent);
