"use client"

import { useState } from "react"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Building2, Settings, Shield, Upload, Save, Check, X, Key } from "lucide-react"

export default function SettingsPage() {
  // Admin Profile
  const [firstName, setFirstName] = useState("John")
  const [lastName, setLastName] = useState("Smith")
  const [email, setEmail] = useState("john.smith@autodealer.com")
  const [phone, setPhone] = useState("+1 (555) 123-4567")

  // Business Info
  const [companyName, setCompanyName] = useState("AutoDealer Premium Cars")
  const [businessPhone, setBusinessPhone] = useState("+1 (555) 987-6543")
  const [businessEmail, setBusinessEmail] = useState("info@autodealer.com")
  const [address, setAddress] = useState("123 Auto Street, Car City, AC 12345")
  const [vatNumber, setVatNumber] = useState("VAT123456789")

  // Platform Config
  const [currency, setCurrency] = useState("usd")
  const [enableSales, setEnableSales] = useState(true)
  const [enableRentals, setEnableRentals] = useState(true)
  const [enableNewsletter, setEnableNewsletter] = useState(false)
  const [maintenanceMode, setMaintenanceMode] = useState(false)

  // Security
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const passwordChecks = {
    length: newPassword.length >= 8,
    uppercase: /[A-Z]/.test(newPassword),
    lowercase: /[a-z]/.test(newPassword),
    number: /[0-9]/.test(newPassword),
  }

  return (
    <AdminLayout title="Settings">
      <div className="space-y-2 mb-6">
        <p className="text-muted-foreground">Manage your admin profile and platform configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Admin Profile */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="h-8 w-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <User className="h-4 w-4 text-blue-400" />
              </div>
              Admin Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">First Name</Label>
                <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Last Name</Label>
                <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Phone</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Profile Picture</Label>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center text-sm font-semibold border-2 border-background">JS</div>
                  <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center text-sm font-semibold border-2 border-background">JS</div>
                </div>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Upload className="h-3 w-3" />
                  Upload New
                </Button>
              </div>
            </div>
            <Button className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white">
              <Save className="h-4 w-4" />
              Update Profile
            </Button>
          </CardContent>
        </Card>

        {/* Business Information */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="h-8 w-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-purple-400" />
              </div>
              Business Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Company Name</Label>
              <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Business Phone</Label>
                <Input value={businessPhone} onChange={(e) => setBusinessPhone(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Business Email</Label>
                <Input value={businessEmail} onChange={(e) => setBusinessEmail(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Address</Label>
              <Input value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">VAT Number</Label>
              <Input value={vatNumber} onChange={(e) => setVatNumber(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Company Logo</Label>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Upload className="h-3 w-3" />
                Upload Logo
              </Button>
            </div>
            <Button className="w-full gap-2 bg-red-600 hover:bg-red-700 text-white">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Platform Configuration */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="h-8 w-8 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <Settings className="h-4 w-4 text-yellow-400" />
              </div>
              Platform Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Default Currency</Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD - US Dollar</SelectItem>
                  <SelectItem value="eur">EUR - Euro</SelectItem>
                  <SelectItem value="xof">XOF - CFA Franc</SelectItem>
                  <SelectItem value="gbp">GBP - British Pound</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Enable Sales</p>
                  <p className="text-xs text-muted-foreground">Allow vehicle sales on the platform</p>
                </div>
                <Switch checked={enableSales} onCheckedChange={setEnableSales} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Enable Rentals</p>
                  <p className="text-xs text-muted-foreground">Allow vehicle rentals on the platform</p>
                </div>
                <Switch checked={enableRentals} onCheckedChange={setEnableRentals} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Enable Newsletter</p>
                  <p className="text-xs text-muted-foreground">Send newsletters to subscribed customers</p>
                </div>
                <Switch checked={enableNewsletter} onCheckedChange={setEnableNewsletter} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Maintenance Mode</p>
                  <p className="text-xs text-muted-foreground">Put the website in maintenance mode</p>
                </div>
                <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
              </div>
            </div>

            <Button className="w-full gap-2 bg-yellow-600 hover:bg-yellow-700 text-white">
              <Save className="h-4 w-4" />
              Save Settings
            </Button>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="h-8 w-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                <Shield className="h-4 w-4 text-red-400" />
              </div>
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Current Password</Label>
              <Input type="password" placeholder="Enter current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">New Password</Label>
              <Input type="password" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Confirm New Password</Label>
              <Input type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>

            {newPassword && (
              <div className="space-y-2 p-3 rounded-lg bg-muted/50">
                <p className="text-sm font-medium">Password Requirements:</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    {passwordChecks.length ? <Check className="h-3 w-3 text-green-400" /> : <X className="h-3 w-3 text-red-400" />}
                    <span className={passwordChecks.length ? "text-green-400" : "text-muted-foreground"}>At least 8 characters</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    {passwordChecks.uppercase ? <Check className="h-3 w-3 text-green-400" /> : <X className="h-3 w-3 text-red-400" />}
                    <span className={passwordChecks.uppercase ? "text-green-400" : "text-muted-foreground"}>One uppercase letter</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    {passwordChecks.lowercase ? <Check className="h-3 w-3 text-green-400" /> : <X className="h-3 w-3 text-red-400" />}
                    <span className={passwordChecks.lowercase ? "text-green-400" : "text-muted-foreground"}>One lowercase letter</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    {passwordChecks.number ? <Check className="h-3 w-3 text-green-400" /> : <X className="h-3 w-3 text-red-400" />}
                    <span className={passwordChecks.number ? "text-green-400" : "text-muted-foreground"}>One number</span>
                  </div>
                </div>
              </div>
            )}

            <Button className="w-full gap-2 bg-red-600 hover:bg-red-700 text-white">
              <Key className="h-4 w-4" />
              Change Password
            </Button>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
