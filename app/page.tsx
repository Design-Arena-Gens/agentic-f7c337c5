"use client";

import { useState } from "react";
import { Phone, Users, Calendar, TrendingUp, Settings, PhoneCall, CheckCircle, Clock, X } from "lucide-react";
import { motion } from "framer-motion";

interface Call {
  id: number;
  name: string;
  phone: string;
  status: "pending" | "calling" | "completed" | "failed";
  property: string;
  duration?: string;
  outcome?: string;
}

interface Agent {
  id: number;
  name: string;
  status: "idle" | "busy";
  callsToday: number;
  successRate: number;
}

export default function Home() {
  const [calls, setCalls] = useState<Call[]>([
    { id: 1, name: "Rajesh Kumar", phone: "+91 98765 43210", status: "completed", property: "3BHK Sector 62", duration: "5:32", outcome: "Interested - Follow up scheduled" },
    { id: 2, name: "Priya Sharma", phone: "+91 98765 43211", status: "calling", property: "2BHK Sector 137" },
    { id: 3, name: "Amit Singh", phone: "+91 98765 43212", status: "pending", property: "4BHK Sector 50" },
    { id: 4, name: "Neha Verma", phone: "+91 98765 43213", status: "pending", property: "Studio Sector 18" },
    { id: 5, name: "Suresh Patel", phone: "+91 98765 43214", status: "completed", property: "3BHK Sector 78", duration: "3:45", outcome: "Not interested - Budget constraints" },
  ]);

  const [agents] = useState<Agent[]>([
    { id: 1, name: "Agent Alpha", status: "busy", callsToday: 47, successRate: 68 },
    { id: 2, name: "Agent Beta", status: "busy", callsToday: 52, successRate: 71 },
    { id: 3, name: "Agent Gamma", status: "idle", callsToday: 38, successRate: 65 },
  ]);

  const [stats] = useState({
    totalCalls: 157,
    completed: 124,
    scheduled: 33,
    successRate: 68,
  });

  const [newLead, setNewLead] = useState({ name: "", phone: "", property: "" });

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLead.name && newLead.phone && newLead.property) {
      const newCall: Call = {
        id: calls.length + 1,
        name: newLead.name,
        phone: newLead.phone,
        property: newLead.property,
        status: "pending",
      };
      setCalls([...calls, newCall]);
      setNewLead({ name: "", phone: "", property: "" });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-300";
      case "calling":
        return "bg-blue-100 text-blue-800 border-blue-300 animate-pulse";
      case "failed":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "calling":
        return <PhoneCall className="w-4 h-4" />;
      case "failed":
        return <X className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b-4 border-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-indigo-600 p-3 rounded-xl">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Noida Hub</h1>
                <p className="text-sm text-gray-600">AI-Powered Calling Agent System</p>
              </div>
            </div>
            <button className="flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Calls Today</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalCalls}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-gray-900">{stats.completed}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-orange-500"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Scheduled</p>
                <p className="text-3xl font-bold text-gray-900">{stats.scheduled}</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <Calendar className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-3xl font-bold text-gray-900">{stats.successRate}%</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Agents */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Users className="w-6 h-6 text-indigo-600" />
                <h2 className="text-xl font-bold text-gray-900">Active Agents</h2>
              </div>
              <div className="space-y-4">
                {agents.map((agent) => (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${agent.status === "busy" ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}></div>
                        <span className="font-semibold text-gray-900">{agent.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${agent.status === "busy" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}>
                        {agent.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-gray-600">Calls Today</p>
                        <p className="font-bold text-gray-900">{agent.callsToday}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Success</p>
                        <p className="font-bold text-gray-900">{agent.successRate}%</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Add New Lead Form */}
              <div className="mt-8 border-t pt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Lead</h3>
                <form onSubmit={handleAddLead} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Name"
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Property Interest"
                    value={newLead.property}
                    onChange={(e) => setNewLead({ ...newLead, property: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
                  >
                    Add Lead
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Call Queue */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <PhoneCall className="w-6 h-6 text-indigo-600" />
                  <h2 className="text-xl font-bold text-gray-900">Call Queue</h2>
                </div>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-semibold">
                  Start Campaign
                </button>
              </div>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {calls.map((call, index) => (
                  <motion.div
                    key={call.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{call.name}</h3>
                          <span className={`inline-flex items-center space-x-1 text-xs px-3 py-1 rounded-full border ${getStatusColor(call.status)}`}>
                            {getStatusIcon(call.status)}
                            <span className="capitalize">{call.status}</span>
                          </span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>{call.phone}</span>
                          </p>
                          <p className="font-medium text-indigo-600">{call.property}</p>
                          {call.duration && (
                            <p className="text-xs">
                              <span className="font-semibold">Duration:</span> {call.duration}
                            </p>
                          )}
                          {call.outcome && (
                            <p className="text-xs bg-gray-50 p-2 rounded mt-2">
                              <span className="font-semibold">Outcome:</span> {call.outcome}
                            </p>
                          )}
                        </div>
                      </div>
                      {call.status === "pending" && (
                        <button className="ml-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                          Call Now
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
