
    module.exports = function (app) {
        const modelName = "eventGrants";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            grantCode: { type:  String , required: true, unique: true, index: true, trim: true, comment: "Grant Code, p, false, true, true, true, true, true, true, , , , ," },
eventId: { type: Schema.Types.ObjectId, ref: "communityEvents", comment: "Community Event, dropdown, false, true, true, true, true, true, true, communityEvents, communityEvents, one-to-one, title," },
organizationId: { type: Schema.Types.ObjectId, ref: "partnerOrganizations", comment: "Partner Organization, dropdown, false, true, true, true, true, true, true, partnerOrganizations, partnerOrganizations, one-to-one, name," },
requestedAmountUsd: { type: Number, required: true, comment: "Requested Amount (USD), inputNumber, false, true, true, true, true, true, true, , , , ," },
appliedDaysInAdvance: { type: Number, required: true, comment: "Days Applied in Advance, inputNumber, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, index: true, trim: true, comment: "Grant Status, dropdown, false, true, true, true, true, true, true, , , , ," },
participantEvidenceProvided: { type: Boolean, required: false, comment: "Participant Evidence Provided, p_boolean, false, true, true, true, true, true, true, , , , ," },
claimableReceiptsProvided: { type: Boolean, required: false, comment: "Claimable Receipts Provided, p_boolean, false, true, true, true, true, true, true, , , , ," },
disbursementNotes: { type:  String , trim: true, comment: "Disbursement Notes, inputTextarea, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };