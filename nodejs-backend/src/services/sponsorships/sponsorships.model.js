
    module.exports = function (app) {
        const modelName = "sponsorships";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            sponsorName: { type:  String , required: true, index: true, trim: true, comment: "Sponsor Name, p, false, true, true, true, true, true, true, , , , ," },
sponsorCategory: { type:  String , required: true, index: true, trim: true, comment: "Sponsor Category, dropdown, false, true, true, true, true, true, true, , , , ," },
tier: { type:  String , required: true, index: true, trim: true, comment: "Sponsorship Tier, dropdown, false, true, true, true, true, true, true, , , , ," },
commitmentAmountUsd: { type: Number, required: true, comment: "Commitment Amount (USD), inputNumber, false, true, true, true, true, true, true, , , , ," },
regionFocus: { type:  String , index: true, trim: true, comment: "Region Focus, p, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, index: true, trim: true, comment: "Sponsorship Status, dropdown, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };