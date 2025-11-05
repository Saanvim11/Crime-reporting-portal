"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, MapPin, Calendar, Clock, Camera, Paperclip, Shield, AlertTriangle } from "lucide-react"

export default function CrimeReportForm() {
  const [step, setStep] = useState(1)
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [crimeType, setCrimeType] = useState("")
  const [idType, setIdType] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 2000)
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Report a Crime</span> Safely & Securely
          </h2>
          <p className="text-lg text-charcoal-600 max-w-3xl mx-auto">
            Your information is protected. You can choose to remain anonymous.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            {!isSubmitted ? (
              <form onSubmit={handleSubmit}>
                <div className="p-8">
                  <div className="flex justify-between items-center mb-8">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`flex items-center ${i < step ? "text-crimson-600" : i === step ? "text-charcoal-800" : "text-charcoal-400"}`}
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                            i < step ? "bg-crimson-600" : i === step ? "bg-charcoal-800" : "bg-charcoal-300"
                          }`}
                        >
                          {i}
                        </div>
                        <span className="ml-2 font-medium">
                          {i === 1 ? "Incident Details" : i === 2 ? "Location & Time" : "Evidence & Submit"}
                        </span>
                        {i < 3 && (
                          <div className={`h-1 w-16 mx-4 ${i < step ? "bg-crimson-600" : "bg-charcoal-300"}`} />
                        )}
                      </div>
                    ))}
                  </div>

                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="space-y-6">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center space-x-2">
                            <Shield className="h-5 w-5 text-crimson-600" />
                            <h3 className="text-xl font-semibold">Incident Details</h3>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch id="anonymous" checked={isAnonymous} onCheckedChange={setIsAnonymous} />
                            <Label htmlFor="anonymous">Report Anonymously</Label>
                          </div>
                        </div>

                        {!isAnonymous && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <Label htmlFor="name">Your Name</Label>
                              <Input id="name" placeholder="Enter your full name" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="contact">Contact Number</Label>
                              <Input id="contact" placeholder="Enter your contact number" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email">Email Address</Label>
                              <Input id="email" type="email" placeholder="Enter your email address" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="id">ID Type</Label>
                              <Select value={idType} onValueChange={setIdType}>
                                <SelectTrigger id="id">
                                  <SelectValue placeholder="Select ID type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="aadhar">Aadhar Card</SelectItem>
                                  <SelectItem value="pan">PAN Card</SelectItem>
                                  <SelectItem value="voter">Voter ID</SelectItem>
                                  <SelectItem value="driving">Driving License</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        )}

                        <div className="space-y-2">
                          <Label htmlFor="crime-type">Type of Crime</Label>
                          <Select value={crimeType} onValueChange={setCrimeType}>
                            <SelectTrigger id="crime-type">
                              <SelectValue placeholder="Select crime type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="theft">Theft</SelectItem>
                              <SelectItem value="assault">Assault</SelectItem>
                              <SelectItem value="cybercrime">Cybercrime</SelectItem>
                              <SelectItem value="harassment">Harassment</SelectItem>
                              <SelectItem value="domestic">Domestic Violence</SelectItem>
                              <SelectItem value="fraud">Fraud</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="description">Incident Description</Label>
                          <Textarea
                            id="description"
                            placeholder="Describe what happened in detail..."
                            className="min-h-[150px]"
                          />
                        </div>
                      </div>

                      <div className="mt-8 flex justify-end">
                        <Button
                          type="button"
                          onClick={nextStep}
                          className="bg-crimson-600 hover:bg-crimson-700 text-white"
                        >
                          Next Step
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="space-y-6">
                        <div className="flex items-center space-x-2 mb-6">
                          <MapPin className="h-5 w-5 text-crimson-600" />
                          <h3 className="text-xl font-semibold">Location & Time</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input id="address" placeholder="Enter the street address" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="landmark">Landmark</Label>
                            <Input id="landmark" placeholder="Enter a nearby landmark" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="city">City</Label>
                            <Input id="city" placeholder="Enter city" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="state">State</Label>
                            <Input id="state" placeholder="Enter state" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="pincode">PIN Code</Label>
                            <Input id="pincode" placeholder="Enter PIN code" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label>Use Current Location</Label>
                          <div className="flex items-center space-x-2 mt-2">
                            <Button
                              type="button"
                              variant="outline"
                              className="border-crimson-300 text-crimson-600 hover:bg-crimson-50"
                            >
                              <MapPin className="h-4 w-4 mr-2" />
                              Detect My Location
                            </Button>
                            <span className="text-sm text-charcoal-500">This will use your device's GPS</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-crimson-600" />
                              <Label htmlFor="date">Date of Incident</Label>
                            </div>
                            <Input id="date" type="date" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-crimson-600" />
                              <Label htmlFor="time">Time of Incident</Label>
                            </div>
                            <Input id="time" type="time" />
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex justify-between">
                        <Button type="button" variant="outline" onClick={prevStep} className="border-charcoal-300">
                          Previous Step
                        </Button>
                        <Button
                          type="button"
                          onClick={nextStep}
                          className="bg-crimson-600 hover:bg-crimson-700 text-white"
                        >
                          Next Step
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="space-y-6">
                        <div className="flex items-center space-x-2 mb-6">
                          <Camera className="h-5 w-5 text-crimson-600" />
                          <h3 className="text-xl font-semibold">Evidence & Submit</h3>
                        </div>

                        <div className="space-y-4">
                          <Label>Upload Evidence (Optional)</Label>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-crimson-300 transition-colors cursor-pointer">
                              <div className="flex flex-col items-center">
                                <Camera className="h-8 w-8 text-charcoal-400 mb-2" />
                                <span className="text-sm font-medium text-charcoal-600">Photos</span>
                                <span className="text-xs text-charcoal-400 mt-1">JPG, PNG, etc.</span>
                              </div>
                            </div>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-crimson-300 transition-colors cursor-pointer">
                              <div className="flex flex-col items-center">
                                <Upload className="h-8 w-8 text-charcoal-400 mb-2" />
                                <span className="text-sm font-medium text-charcoal-600">Videos</span>
                                <span className="text-xs text-charcoal-400 mt-1">MP4, MOV, etc.</span>
                              </div>
                            </div>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-crimson-300 transition-colors cursor-pointer">
                              <div className="flex flex-col items-center">
                                <Paperclip className="h-8 w-8 text-charcoal-400 mb-2" />
                                <span className="text-sm font-medium text-charcoal-600">Documents</span>
                                <span className="text-xs text-charcoal-400 mt-1">PDF, DOC, etc.</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <Label>Witnesses (Optional)</Label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input placeholder="Witness Name" />
                            <Input placeholder="Witness Contact" />
                          </div>
                          <Button type="button" variant="outline" className="text-sm">
                            + Add Another Witness
                          </Button>
                        </div>

                        <div className="space-y-2 pt-4">
                          <div className="flex items-center space-x-2">
                            <Checkbox id="terms" />
                            <Label htmlFor="terms" className="text-sm">
                              I confirm that the information provided is true to the best of my knowledge.
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="consent" />
                            <Label htmlFor="consent" className="text-sm">
                              I consent to share this information with relevant law enforcement agencies.
                            </Label>
                          </div>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
                          <div className="flex items-start">
                            <AlertTriangle className="h-5 w-5 text-amber-500 mr-3 mt-0.5" />
                            <div>
                              <h4 className="text-sm font-medium text-amber-800">Important Notice</h4>
                              <p className="text-xs text-amber-700 mt-1">
                                Filing a false report is a punishable offense under Section 182 of the Indian Penal
                                Code, which can lead to imprisonment for up to six months, or a fine, or both.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex justify-between">
                        <Button type="button" variant="outline" onClick={prevStep} className="border-charcoal-300">
                          Previous Step
                        </Button>
                        <Button
                          type="submit"
                          className="bg-crimson-600 hover:bg-crimson-700 text-white"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Submitting..." : "Submit Report"}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="p-8 text-center"
              >
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-charcoal-800 mb-2">Report Submitted Successfully</h3>
                <p className="text-charcoal-600 mb-6">
                  Your report has been submitted successfully. A reference number has been sent to your contact details.
                </p>
                <div className="bg-gray-100 rounded-lg p-4 mb-6 inline-block">
                  <p className="text-lg font-mono font-medium text-charcoal-800">REF: CRP-2023-78945</p>
                </div>
                <p className="text-charcoal-600 mb-8">
                  You can use this reference number to track the status of your report.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-crimson-600 hover:bg-crimson-700 text-white">Track Your Report</Button>
                  <Button variant="outline" className="border-crimson-300 text-crimson-600 hover:bg-crimson-50">
                    Submit Another Report
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

