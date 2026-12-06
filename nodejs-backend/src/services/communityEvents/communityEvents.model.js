
    module.exports = function (app) {
        const modelName = "communityEvents";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            title: { type:  String , required: true, index: true, trim: true, comment: "Event Title, p, false, true, true, true, true, true, true, , , , ," },
pillar: { type:  String , required: true, index: true, trim: true, comment: "Program Pillar, dropdown, false, true, true, true, true, true, true, , , , ," },
organizerId: { type: Schema.Types.ObjectId, ref: "partnerOrganizations", comment: "Partner Organization, dropdown, false, true, true, true, true, true, true, partnerOrganizations, partnerOrganizations, one-to-one, name," },
leadAmbassadorId: { type: Schema.Types.ObjectId, ref: "ambassadors", comment: "Lead Ambassador, dropdown, false, true, true, true, true, true, true, ambassadors, ambassadors, one-to-one, fullName," },
region: { type:  String , required: true, index: true, trim: true, comment: "Region, p, false, true, true, true, true, true, true, , , , ," },
eventDate: { type: Date, required: true, comment: "Event Date, p_calendar, false, true, true, true, true, true, true, , , , ," },
expectedAttendance: { type: Number, required: true, comment: "Expected Attendance, inputNumber, false, true, true, true, true, true, true, , , , ," },
actualAttendance: { type: Number, comment: "Actual Attendance, inputNumber, false, true, true, true, true, true, true, , , , ," },
estimatedCostUsd: { type: Number, comment: "Estimated Cost (USD), inputNumber, false, true, true, true, true, true, true, , , , ," },
socialImpactSummary: { type:  String , trim: true, comment: "Social Impact and Coverage, inputTextarea, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };