
    module.exports = function (app) {
        const modelName = "ambassadors";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fullName: { type:  String , required: true, index: true, trim: true, comment: "Full Name, p, false, true, true, true, true, true, true, , , , ," },
email: { type:  String , required: true, unique: true, index: true, trim: true, comment: "Email, p, false, true, true, true, true, true, true, , , , ," },
organizationId: { type: Schema.Types.ObjectId, ref: "partnerOrganizations", comment: "Partner Organization, dropdown, false, true, true, true, true, true, true, partnerOrganizations, partnerOrganizations, one-to-one, name," },
userId: { type: Schema.Types.ObjectId, ref: "users", comment: "User Account, dropdown, false, true, true, true, true, true, true, users, users, one-to-one, email," },
trainingStatus: { type:  String , required: true, index: true, trim: true, comment: "Training Status, dropdown, false, true, true, true, true, true, true, , , , ," },
lmsUrl: { type:  String , trim: true, comment: "LMS Portal URL, p, false, true, true, true, true, true, true, , , , ," },
activePillars: { type: [String] , trim: true, description: "isArray", comment: "Active Program Pillars, chip, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };