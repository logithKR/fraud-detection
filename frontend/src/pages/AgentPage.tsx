import React, { useState, useEffect, useRef } from 'react';
import { SessionSidebar } from '../components/agent/SessionSidebar';
import { ActionCard } from '../components/agent/ActionCard';
import { StreamingStatusIndicator } from '../components/agent/StreamingStatusIndicator';
import { ConfidenceBadge } from '../components/agent/ConfidenceBadge';
import { SuggestedPrompts } from '../components/agent/SuggestedPrompts';
import { Button } from '../components/common/Button';
import { useSessionStore } from '../store/sessionStore';
import { streamAgentRun } from '../services/agentStream';
import { fetchApi } from '../services/api';
import { Send, Bot, User as UserIcon, GitBranch } from 'lucide-react';
import { ChatMessage, TraceStep } from '../types';

export const AgentPage: React.FC = () => {
  const {
    activeSessionId,
    setActiveSessionId,
    messages,
    setMessages,
    addMessage,
    streamingSteps,
    addStreamingStep,
    setStreamingSteps,
    isStreaming,
    setIsStreaming,
    streamingStatusText,
    setStreamingStatusText,
    isTracePanelOpen,
    toggleTracePanel,
  } = useSessionStore();

  const [promptInput, setPromptInput] = useState('');
  const [latestConfidence, setLatestConfidence] = useState<'HIGH' | 'MEDIUM' | 'LOW' | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadMessages() {
      try {
        const msgs = await fetchApi<ChatMessage[]>(`/agent/sessions/${activeSessionId}/messages`);
        setMessages(msgs);
      } catch (err) {
        console.error('Failed to load chat history', err);
      }
    }
    loadMessages();
  }, [activeSessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingSteps, isStreaming]);

  const handleSendPrompt = async (textToSend?: string) => {
    const text = textToSend || promptInput;
    if (!text.trim() || isStreaming) return;

    setPromptInput('');
    setLatestConfidence(null);
    setStreamingSteps([]);
    setIsStreaming(true);
    setStreamingStatusText('Initializing perception pass...');

    const userMsg: ChatMessage = {
      id: Date.now(),
      session_id: activeSessionId,
      role: 'user',
      content: text,
      created_at: new Date().toISOString(),
    };
    addMessage(userMsg);

    await streamAgentRun(
      activeSessionId,
      text,
      (step: TraceStep) => {
        addStreamingStep(step);
        setStreamingStatusText(`Step ${step.step}: ${step.name}`);
      },
      (finalData: any) => {
        setIsStreaming(false);
        setLatestConfidence(finalData.confidence || 'HIGH');
        const assistantMsg: ChatMessage = {
          id: Date.now() + 1,
          session_id: activeSessionId,
          role: 'assistant',
          content: finalData.final_output,
          created_at: new Date().toISOString(),
        };
        addMessage(assistantMsg);
      },
      (err: any) => {
        setIsStreaming(false);
        setStreamingStatusText('Error during agent execution');
        console.error(err);
      }
    );
  };

  const handleNewSession = () => {
    const newId = 'sess_' + Math.random().toString(36).substring(2, 9);
    setActiveSessionId(newId);
    setLatestConfidence(null);
    setStreamingSteps([]);
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Session History Sidebar */}
      <SessionSidebar
        activeSessionId={activeSessionId}
        onSelectSession={setActiveSessionId}
        onNewSession={handleNewSession}
      />

      {/* Main Chat Thread Area */}
      <div className="flex-1 flex flex-col h-full bg-page overflow-hidden relative">
        {/* Top Chat Toolbar */}
        <div className="h-12 px-6 border-b border-border bg-surface flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 font-mono text-xs text-secondary">
            <span className="text-muted">SESSION:</span>
            <span className="text-accent font-semibold">{activeSessionId}</span>
            {latestConfidence && <ConfidenceBadge score={latestConfidence} />}
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={toggleTracePanel}
            icon={<GitBranch className="w-3.5 h-3.5 text-accent" />}
          >
            {isTracePanelOpen ? 'Hide Trace' : 'View Full Trace'}
          </Button>
        </div>

        {/* Message Thread List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 && !isStreaming ? (
            <div className="max-w-2xl mx-auto py-10 space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mx-auto">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-primary">Autonomous Agent Workspace</h3>
                <p className="text-xs text-secondary">
                  Select a prompt below or enter an IT triage query to launch the reactive agent loop.
                </p>
              </div>

              <SuggestedPrompts onSelectPrompt={(promptText) => handleSendPrompt(promptText)} />
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-1">
                        <Bot className="w-4.5 h-4.5" />
                      </div>
                    )}

                    <div className={`max-w-xl rounded-2xl p-4 text-xs leading-relaxed space-y-2 ${
                      isUser
                        ? 'bg-accent text-white rounded-tr-none'
                        : 'bg-surface border border-border text-primary rounded-tl-none'
                    }`}>
                      {msg.action_data ? (
                        <ActionCard
                          tool={msg.action_data.tool}
                          status={msg.action_data.status}
                          summary={msg.action_data.summary}
                          ticket_code={msg.action_data.ticket_code}
                        />
                      ) : (
                        <div className="whitespace-pre-wrap font-sans">{msg.content}</div>
                      )}
                    </div>

                    {isUser && (
                      <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center shrink-0 mt-1 font-mono text-xs">
                        <UserIcon className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Streaming Status Bar & Input Bar */}
        <div className="p-4 border-t border-border bg-surface backdrop-blur-md space-y-3">
          {isStreaming && (
            <div className="max-w-3xl mx-auto">
              <StreamingStatusIndicator statusText={streamingStatusText} />
            </div>
          )}

          <div className="max-w-3xl mx-auto flex items-center gap-2">
            <input
              type="text"
              value={promptInput}
              disabled={isStreaming}
              onChange={(e) => setPromptInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendPrompt()}
              placeholder="Ask agent to search incidents, triage tickets, or assess SLA risks..."
              className="flex-1 px-4 py-3 bg-elevated border border-border rounded-xl text-xs text-primary placeholder-muted focus:outline-none focus:border-accent disabled:opacity-50 font-sans transition-colors"
            />
            <Button
              variant="primary"
              disabled={isStreaming || !promptInput.trim()}
              onClick={() => handleSendPrompt()}
              isLoading={isStreaming}
              icon={<Send className="w-4 h-4" />}
            >
              Execute
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
