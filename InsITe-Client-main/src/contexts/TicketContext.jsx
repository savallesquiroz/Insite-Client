// File location: src/contexts/TicketContext.jsx
// This file replaces the existing TicketContext.jsx

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const token = () => localStorage.getItem("token");

export async function createTicket(ticketData) {
    const res = await fetch(`${BASE_URL}/tickets`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token()}`
        },
        body: JSON.stringify(ticketData)
    });
    if(!res.ok) {
        throw new Error("Failed to create ticket");
    }
    return await res.json();
}

export async function getTickets() {
    const res = await fetch(`${BASE_URL}/tickets`, {
        method: "GET",
        headers: { 
            "Authorization": `Bearer ${token()}`
        }
    });
    if(!res.ok) {
        throw new Error("Failed to fetch tickets");
    }
    return await res.json();
}

// ADDED: Get single ticket by ID function
export async function getTicketById(ticketId) {
    const res = await fetch(`${BASE_URL}/tickets/${ticketId}`, {
        method: "GET",
        headers: { 
            "Authorization": `Bearer ${token()}`
        }
    });
    if(!res.ok) {
        if (res.status === 404) {
            throw new Error("Ticket not found");
        }
        throw new Error("Failed to fetch ticket");
    }
    return await res.json();
}

export async function updateTicket(ticketId, updateData) {
    const res = await fetch(`${BASE_URL}/tickets/${ticketId}`, {
        method: "PATCH",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token()}`
        },
        body: JSON.stringify(updateData)
    });
    if(!res.ok) {
        throw new Error("Failed to update ticket");
    }
    return await res.json();
}

export async function addTicketUpdate(ticketId, message) {
    const res = await fetch(`${BASE_URL}/tickets/${ticketId}/updates`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token()}`
        },
        body: JSON.stringify({ message })
    });
    if(!res.ok) {
        throw new Error("Failed to add ticket update");
    }
    return await res.json();
}
