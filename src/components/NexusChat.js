import { aiService } from '../services/aiService.js';

export class NexusChat {
    constructor(containerId = 'nexus-chat-container') {
        this.containerId = containerId;
        this.isOpen = false;
        this.isThinking = false;
        this.isRetrying = false;
        this.messages = [];
        
        this.init();
    }

    init() {
        this.renderBase();
        this.attachEventListeners();
    }

    renderBase() {
        const container = document.getElementById(this.containerId) || document.body;
        const chatHtml = `
            <div id="nexus-chat-widget" class="fixed bottom-6 right-6 z-50">
                <button id="nexus-toggle" class="w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform">
                    <i data-lucide="message-square"></i>
                </button>
                
                <div id="nexus-window" class="fixed bottom-24 right-6 w-96 h-[600px] bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 flex flex-col hidden transition-all duration-300 transform translate-y-4 opacity-0">
                    <!-- Header -->
                    <div class="bg-gradient-to-r from-purple-600 to-blue-600 p-4 rounded-t-2xl flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                <i data-lucide="bot"></i>
                            </div>
                            <div>
                                <h3 class="font-bold text-white">Nexus AI</h3>
                                <p id="nexus-status" class="text-[10px] text-white/70 uppercase tracking-widest font-mono">Systems Online</p>
                            </div>
                        </div>
                        <button id="nexus-close" class="text-white/60 hover:text-white transition-colors">
                            <i data-lucide="x"></i>
                        </button>
                    </div>
                    
                    <!-- Content -->
                    <div id="nexus-messages" class="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
                        <div class="flex gap-3">
                            <div class="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <i data-lucide="bot" class="w-4 h-4 text-white"></i>
                            </div>
                            <div class="bg-gray-800 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                                <p class="text-sm text-gray-200">Hi! I'm Nexus AI. How can I help you today?</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Input -->
                    <div class="p-4 border-t border-gray-800 bg-gray-900/50 backdrop-blur-md">
                        <form id="nexus-form" class="flex gap-2">
                            <input 
                                id="nexus-input" 
                                type="text" 
                                placeholder="Ask me anything..." 
                                class="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                autocomplete="off"
                            />
                            <button type="submit" class="w-10 h-10 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center transition-colors">
                                <i data-lucide="send" class="w-4 h-4"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        `;
        
        if (document.getElementById('nexus-chat-widget')) return;
        
        const wrapper = document.createElement('div');
        wrapper.innerHTML = chatHtml;
        document.body.appendChild(wrapper);
        
        if (window.lucide) window.lucide.createIcons();
    }

    attachEventListeners() {
        const toggle = document.getElementById('nexus-toggle');
        const close = document.getElementById('nexus-close');
        const form = document.getElementById('nexus-form');
        const input = document.getElementById('nexus-input');

        toggle.onclick = () => this.toggleWindow();
        close.onclick = () => this.toggleWindow();
        
        form.onsubmit = async (e) => {
            e.preventDefault();
            const message = input.value.trim();
            if (!message || this.isThinking) return;
            
            input.value = '';
            await this.sendMessage(message);
        };
    }

    toggleWindow() {
        const windowEl = document.getElementById('nexus-window');
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
            windowEl.classList.remove('hidden');
            setTimeout(() => {
                windowEl.classList.remove('translate-y-4', 'opacity-0');
            }, 10);
            document.getElementById('nexus-input').focus();
        } else {
            windowEl.classList.add('translate-y-4', 'opacity-0');
            setTimeout(() => {
                windowEl.classList.add('hidden');
            }, 300);
        }
    }

    async sendMessage(text) {
        this.addMessage(text, 'user');
        this.setThinking(true);
        
        try {
            const response = await aiService.getAIResponse(text);
            this.setThinking(false);
            this.addMessage(response, 'ai');
        } catch (error) {
            this.setThinking(false);
            this.addMessage("I'm sorry, I'm having trouble connecting. Let me try that again.", 'ai');
            // Here you could implement specific retry UI
        }
    }

    addMessage(text, sender) {
        const messages = document.getElementById('nexus-messages');
        const div = document.createElement('div');
        
        if (sender === 'user') {
            div.className = 'flex gap-3 justify-end';
            div.innerHTML = `
                <div class="bg-purple-600 rounded-2xl rounded-tr-none p-3 max-w-[80%]">
                    <p class="text-sm text-white">${this.escapeHtml(text)}</p>
                </div>
            `;
        } else {
            div.className = 'flex gap-3';
            div.innerHTML = `
                <div class="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i data-lucide="bot" class="w-4 h-4 text-white"></i>
                </div>
                <div class="bg-gray-800 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                    <p class="text-sm text-gray-200">${this.formatMessage(text)}</p>
                </div>
            `;
        }
        
        messages.appendChild(div);
        if (window.lucide) window.lucide.createIcons();
        messages.scrollTop = messages.scrollHeight;
    }

    setThinking(val) {
        this.isThinking = val;
        const status = document.getElementById('nexus-status');
        if (val) {
            status.textContent = 'Thinking...';
            status.classList.add('animate-pulse', 'text-purple-400');
        } else {
            status.textContent = 'Systems Online';
            status.classList.remove('animate-pulse', 'text-purple-400');
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    formatMessage(text) {
        return text.replace(/\n/g, '<br>');
    }
}

// Helper to initialize chat
export function initNexusChat(containerId) {
    new NexusChat(containerId);
}
