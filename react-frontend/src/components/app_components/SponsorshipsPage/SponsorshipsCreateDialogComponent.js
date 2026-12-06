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
const sponsorCategoryOptions = [];
const tierOptions = [];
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

const SponsorshipsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
          
            if (_.isEmpty(_entity?.sponsorName)) {
                error["sponsorName"] = `Sponsor Name field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.sponsorCategory)) {
                error["sponsorCategory"] = `Sponsor Category field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.tier)) {
                error["tier"] = `Sponsorship Tier field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.commitmentAmountUsd)) {
                error["commitmentAmountUsd"] = `Commitment Amount (USD) field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.status)) {
                error["status"] = `Sponsorship Status field is required`;
                ret = false;
            }
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            sponsorName: _entity?.sponsorName,sponsorCategory: _entity?.sponsorCategory,tier: _entity?.tier,commitmentAmountUsd: _entity?.commitmentAmountUsd,regionFocus: _entity?.regionFocus,status: _entity?.status,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("sponsorships").create(_data);
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Sponsorships created successfully" });
        props.onCreateResult(result);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Sponsorships" });
        }
        setLoading(false);
    };

    

    

    

    
    
    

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

    

    return (
        <Dialog header="Create Sponsorships" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="sponsorships-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="sponsorName">Sponsor Name:</label>
                <InputText id="sponsorName" className="w-full mb-3 p-inputtext-sm" value={_entity?.sponsorName} onChange={(e) => setValByKey("sponsorName", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["sponsorName"]) ? (
              <p className="m-0" key="error-sponsorName">
                {error["sponsorName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="sponsorCategory">Sponsor Category:</label>
                <Dropdown id="sponsorCategory" value={_entity?.sponsorCategory} options={sponsorCategoryOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("sponsorCategory", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["sponsorCategory"]) ? (
              <p className="m-0" key="error-sponsorCategory">
                {error["sponsorCategory"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="tier">Sponsorship Tier:</label>
                <Dropdown id="tier" value={_entity?.tier} options={tierOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("tier", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["tier"]) ? (
              <p className="m-0" key="error-tier">
                {error["tier"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="commitmentAmountUsd">Commitment Amount (USD):</label>
                <InputNumber tooltip="Use only numbers" id="commitmentAmountUsd" className="w-full mb-3 p-inputtext-sm" value={_entity?.commitmentAmountUsd} onValueChange={(e) => setValByKey("commitmentAmountUsd", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["commitmentAmountUsd"]) ? (
              <p className="m-0" key="error-commitmentAmountUsd">
                {error["commitmentAmountUsd"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="regionFocus">Region Focus:</label>
                <InputText id="regionFocus" className="w-full mb-3 p-inputtext-sm" value={_entity?.regionFocus} onChange={(e) => setValByKey("regionFocus", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["regionFocus"]) ? (
              <p className="m-0" key="error-regionFocus">
                {error["regionFocus"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="status">Sponsorship Status:</label>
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

export default connect(mapState, mapDispatch)(SponsorshipsCreateDialogComponent);
