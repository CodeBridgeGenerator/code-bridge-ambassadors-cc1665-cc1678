
    module.exports = function (app) {
        const modelName = "partnerOrganizations";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , required: true, index: true, trim: true, comment: "Organization Name, p, false, true, true, true, true, true, true, , , , ," },
organizationType: { type:  String , required: true, index: true, trim: true, comment: "Organization Type, dropdown, false, true, true, true, true, true, true, , , , ," },
region: { type:  String , required: true, index: true, trim: true, comment: "Region, p, false, true, true, true, true, true, true, , , , ," },
country: { type:  String , index: true, trim: true, comment: "Country, p, false, true, true, true, true, true, true, , , , ," },
isFreeForAcademic: { type: Boolean, required: false, comment: "Free Academic Participation, p_boolean, false, true, true, true, true, true, true, , , , ," },
portalAccessEnabled: { type: Boolean, required: false, comment: "Portal Access Enabled, p_boolean, false, true, true, true, true, true, true, , , , ," },
notes: { type:  String , trim: true, comment: "Notes, inputTextarea, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };