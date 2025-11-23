import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle,
  Loader,
  DollarSign,
  User,
  Home,
  CreditCard,
} from "lucide-react";

export default function LoanPredictionApp() {
  const [formData, setFormData] = useState({
    gender: "Male",
    married: "Yes",
    dependents: "0",
    education: "Graduate",
    self_employed: "No",
    applicant_income: "",
    coapplicant_income: "",
    loan_amount: "",
    loan_term: "360",
    credit_history: "1.0",
    property_area: "Urban",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null);
  };

  const validateForm = () => {
    if (
      !formData.applicant_income ||
      !formData.coapplicant_income ||
      !formData.loan_amount ||
      !formData.loan_term
    ) {
      setError("Please fill all required fields");
      return false;
    }
    if (
      parseFloat(formData.applicant_income) < 0 ||
      parseFloat(formData.coapplicant_income) < 0 ||
      parseFloat(formData.loan_amount) < 0
    ) {
      setError("Income and loan amount cannot be negative");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://localhost:5000/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          applicant_income: parseFloat(formData.applicant_income),
          coapplicant_income: parseFloat(formData.coapplicant_income),
          loan_amount: parseFloat(formData.loan_amount),
          loan_term: parseFloat(formData.loan_term),
        }),
      });

      const data = await response.json();

      if (data.status === "success") {
        setResult(data);
      } else {
        setError(data.message || "Prediction failed");
      }
    } catch (err) {
      setError(
        "Unable to connect to server. Make sure backend is running on port 5000"
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      gender: "Male",
      married: "Yes",
      dependents: "0",
      education: "Graduate",
      self_employed: "No",
      applicant_income: "",
      coapplicant_income: "",
      loan_amount: "",
      loan_term: "360",
      credit_history: "1.0",
      property_area: "Urban",
    });
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-6xl mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <DollarSign className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Loan Approval Prediction System
          </h1>
          <p className="text-gray-600">
            Predict your loan approval status using Machine Learning
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Personal Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option>Male</option>
                        <option>Female</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Marital Status
                      </label>
                      <select
                        name="married"
                        value={formData.married}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dependents
                      </label>
                      <select
                        name="dependents"
                        value={formData.dependents}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option>0</option>
                        <option>1</option>
                        <option>2</option>
                        <option>3+</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Education
                      </label>
                      <select
                        name="education"
                        value={formData.education}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option>Graduate</option>
                        <option>Not Graduate</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Self Employed
                      </label>
                      <select
                        name="self_employed"
                        value={formData.self_employed}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Property Area
                      </label>
                      <select
                        name="property_area"
                        value={formData.property_area}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option>Urban</option>
                        <option>Semiurban</option>
                        <option>Rural</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Financial Information */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2" />
                    Financial Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Applicant Income ($) *
                      </label>
                      <input
                        type="number"
                        name="applicant_income"
                        value={formData.applicant_income}
                        onChange={handleChange}
                        placeholder="e.g., 5000"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Coapplicant Income ($) *
                      </label>
                      <input
                        type="number"
                        name="coapplicant_income"
                        value={formData.coapplicant_income}
                        onChange={handleChange}
                        placeholder="e.g., 1500"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Loan Amount ($) *
                      </label>
                      <input
                        type="number"
                        name="loan_amount"
                        value={formData.loan_amount}
                        onChange={handleChange}
                        placeholder="e.g., 150"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Loan Term (months) *
                      </label>
                      <select
                        name="loan_term"
                        value={formData.loan_term}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option>360</option>
                        <option>180</option>
                        <option>240</option>
                        <option>300</option>
                        <option>480</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Credit History
                      </label>
                      <select
                        name="credit_history"
                        value={formData.credit_history}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="1.0">Good (1.0)</option>
                        <option value="0.0">Bad (0.0)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <Loader className="w-5 h-5 mr-2 animate-spin" />
                        Predicting...
                      </>
                    ) : (
                      "Predict Loan Status"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Result Section */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Prediction Result
              </h2>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-800 font-medium">Error</p>
                    <p className="text-red-600 text-sm mt-1">{error}</p>
                  </div>
                </div>
              )}

              {result && (
                <div
                  className={`rounded-lg p-6 ${
                    result.prediction === 1
                      ? "bg-green-50 border-2 border-green-200"
                      : "bg-red-50 border-2 border-red-200"
                  }`}
                >
                  <div className="flex items-center justify-center mb-4">
                    {result.prediction === 1 ? (
                      <CheckCircle className="w-16 h-16 text-green-600" />
                    ) : (
                      <AlertCircle className="w-16 h-16 text-red-600" />
                    )}
                  </div>
                  <h3
                    className={`text-2xl font-bold text-center mb-2 ${
                      result.prediction === 1
                        ? "text-green-800"
                        : "text-red-800"
                    }`}
                  >
                    {result.loan_status}
                  </h3>
                  {result.confidence && (
                    <div className="text-center">
                      <p className="text-gray-600 text-sm mb-1">Confidence</p>
                      <p
                        className={`text-3xl font-bold ${
                          result.prediction === 1
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {result.confidence}%
                      </p>
                    </div>
                  )}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 text-center">
                      {result.prediction === 1
                        ? "Your loan application is likely to be approved based on the provided information."
                        : "Your loan application may face challenges. Consider improving credit history or adjusting loan amount."}
                    </p>
                  </div>
                </div>
              )}

              {!result && !error && (
                <div className="text-center py-12">
                  <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    Fill the form and click "Predict" to see your loan approval
                    prediction
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Powered by Machine Learning | Loan Prediction System 2025</p>
        </div>
      </div>
    </div>
  );
}
