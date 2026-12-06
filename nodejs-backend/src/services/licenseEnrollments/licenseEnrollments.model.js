
    module.exports = function (app) {
        const modelName = "licenseEnrollments";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            learnerName: { type:  String , required: true, index: true, trim: true, comment: "Learner Name, p, false, true, true, true, true, true, true, , , , ," },
learnerEmail: { type:  String , index: true, trim: true, comment: "Learner Email, p, false, true, true, true, true, true, true, , , , ," },
organizationId: { type: Schema.Types.ObjectId, ref: "partnerOrganizations", comment: "Partner Organization, dropdown, false, true, true, true, true, true, true, partnerOrganizations, partnerOrganizations, one-to-one, name," },
ambassadorId: { type: Schema.Types.ObjectId, ref: "ambassadors", comment: "Ambassador, dropdown, false, true, true, true, true, true, true, ambassadors, ambassadors, one-to-one, fullName," },
licenseTier: { type:  String , required: true, index: true, trim: true, comment: "License Tier, dropdown, false, true, true, true, true, true, true, , , , ," },
discountEligible: { type: Boolean, required: false, comment: "Discount Eligible, p_boolean, false, true, true, true, true, true, true, , , , ," },
lmsCourseUrl: { type:  String , trim: true, comment: "LMS Course URL, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };