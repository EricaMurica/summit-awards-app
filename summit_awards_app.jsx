import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { format } from "date-fns";

export default function SummitAwardsApp() {
  const [formData, setFormData] = useState({
    serviceUnit: "",
    submissionType: "",
    activityDescription: "",
    activityDate: "",
    points: 0,
    rewardRequested: "",
    contactName: "",
    contactEmail: "",
    specialNotes: "",
  });

  const pointsByType = {
    "Girl Event": 10,
    "Volunteer Support": 8,
    "Service Unit Meeting": 5,
    "Financials": 12,
    "Training/Workshop": 7,
    "Other": 5,
  };

  const handleChange = (key, value) => {
    const newPoints = key === "submissionType" ? pointsByType[value] || 0 : formData.points;
    setFormData({ ...formData, [key]: value, points: newPoints });
  };

  const handleSubmit = () => {
    console.log("Submitted data:", formData);
    alert("Submission recorded! (In real version, this would go to Google Sheets)");
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-center">Service Unit Summit Awards</h1>

      <Card>
        <CardContent className="space-y-4 p-6">
          <div>
            <Label>Service Unit Number</Label>
            <Input value={formData.serviceUnit} onChange={(e) => handleChange("serviceUnit", e.target.value)} />
          </div>

          <div>
            <Label>Submission Type</Label>
            <Select onValueChange={(value) => handleChange("submissionType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a type" />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(pointsByType).map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Activity Description</Label>
            <Textarea value={formData.activityDescription} onChange={(e) => handleChange("activityDescription", e.target.value)} />
          </div>

          <div>
            <Label>Date of Activity</Label>
            <Input type="date" value={formData.activityDate} onChange={(e) => handleChange("activityDate", e.target.value)} />
          </div>

          <div>
            <Label>Points Earned</Label>
            <Input value={formData.points} readOnly />
          </div>

          <Button className="w-full" onClick={handleSubmit}>Submit Activity</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-4 p-6">
          <h2 className="text-xl font-semibold">Redeem Points</h2>

          <div>
            <Label>Reward Requested</Label>
            <Input value={formData.rewardRequested} onChange={(e) => handleChange("rewardRequested", e.target.value)} />
          </div>

          <div>
            <Label>Contact Name</Label>
            <Input value={formData.contactName} onChange={(e) => handleChange("contactName", e.target.value)} />
          </div>

          <div>
            <Label>Contact Email</Label>
            <Input type="email" value={formData.contactEmail} onChange={(e) => handleChange("contactEmail", e.target.value)} />
          </div>

          <div>
            <Label>Special Notes</Label>
            <Textarea value={formData.specialNotes} onChange={(e) => handleChange("specialNotes", e.target.value)} />
          </div>

          <Button className="w-full" onClick={handleSubmit}>Redeem Points</Button>
        </CardContent>
      </Card>
    </div>
  );
}
