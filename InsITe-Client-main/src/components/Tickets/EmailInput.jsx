import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faUser, faSpinner } from '@fortawesome/free-solid-svg-icons';

const EmailInput = ({ onEmailsChange, placeholder, error }) => {
  const [inputValue, setInputValue] = useState('');
  const [emails, setEmails] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Mock data - in real app, this would come from API
  const mockUsers = [
    'john.doe@company.com',
    'jane.smith@company.com',
    'mike.johnson@company.com',
    'sarah.wilson@company.com',
    'david.brown@company.com',
    'lisa.davis@company.com',
    'admin@company.com',
    'it.support@company.com'
  ];

  useEffect(() => {
    onEmailsChange(emails);
  }, [emails, onEmailsChange]);

  const searchUsers = async (query) => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const filtered = mockUsers.filter(email => 
        email.toLowerCase().includes(query.toLowerCase()) &&
        !emails.includes(email)
      );
      setSuggestions(filtered.slice(0, 5));
      setIsLoading(false);
    }, 300);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (value.includes(',') || value.includes(';')) {
      const newEmail = value.replace(/[,;]/g, '').trim();
      if (newEmail && isValidEmail(newEmail)) {
        addEmail(newEmail);
        setInputValue('');
        setShowSuggestions(false);
      }
    } else {
      searchUsers(value);
      setShowSuggestions(value.length > 0);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === 'Tab') {
      e.preventDefault();
      if (inputValue.trim() && isValidEmail(inputValue.trim())) {
        addEmail(inputValue.trim());
        setInputValue('');
        setShowSuggestions(false);
      }
    } else if (e.key === 'Backspace' && !inputValue && emails.length > 0) {
      removeEmail(emails.length - 1);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const addEmail = (email) => {
    if (!emails.includes(email) && isValidEmail(email)) {
      setEmails(prev => [...prev, email]);
    }
  };

  const removeEmail = (index) => {
    setEmails(prev => prev.filter((_, i) => i !== index));
  };

  const selectSuggestion = (email) => {
    addEmail(email);
    setInputValue('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative">
      <div className={`w-full min-h-[42px] px-3 py-2 border rounded-md focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent ${
        error ? 'border-red-300' : 'border-gray-300'
      }`}>
        <div className="flex flex-wrap gap-2 items-center">
          {/* Email Tags */}
          {emails.map((email, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-md text-sm bg-blue-100 text-blue-800"
            >
              <FontAwesomeIcon icon={faUser} className="mr-1 h-3 w-3" />
              {email}
              <button
                type="button"
                onClick={() => removeEmail(index)}
                className="ml-1 hover:text-blue-600"
              >
                <FontAwesomeIcon icon={faTimes} className="h-3 w-3" />
              </button>
            </span>
          ))}
          
          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => inputValue && setShowSuggestions(true)}
            placeholder={emails.length === 0 ? placeholder : 'Add another email...'}
            className="flex-1 min-w-[200px] outline-none bg-transparent"
          />
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div
          ref={suggestionsRef}
          className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto"
        >
          {isLoading ? (
            <div className="px-4 py-3 text-center text-gray-500">
              <FontAwesomeIcon icon={faSpinner} className="animate-spin mr-2" />
              Searching users...
            </div>
          ) : suggestions.length > 0 ? (
            suggestions.map((email, index) => (
              <button
                key={index}
                type="button"
                onClick={() => selectSuggestion(email)}
                className="w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none flex items-center"
              >
                <FontAwesomeIcon icon={faUser} className="mr-3 h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-900">{email}</span>
              </button>
            ))
          ) : inputValue.length > 1 ? (
            <div className="px-4 py-3 text-center text-gray-500 text-sm">
              No users found. You can still add "{inputValue}" by pressing Enter.
            </div>
          ) : null}
        </div>
      )}

      {/* Help Text */}
      <p className="text-xs text-gray-500 mt-1">
        Type email addresses and press Enter, or use commas to separate multiple emails
      </p>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

export default EmailInput;
