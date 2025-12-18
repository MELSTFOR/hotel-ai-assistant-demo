/**
 * HOTEL PREMIUM - ASISTENTE VIRTUAL IA
 * Demo para propuesta comercial con integración n8n
 * =================================================
 */

class HotelAssistant {
    constructor() {
        // Configuración inicial
        this.currentLanguage = 'es';
        this.conversationHistory = [];
        this.n8nWebhookUrl = 'https://n8n.hotelpremium.com/webhook/guest-chat'; // URL simulada
        this.isTyping = false;
        
        // Inicialización
        this.init();
    }

    /**
     * Inicialización de la aplicación
     */
    init() {
        this.setupEventListeners();
        this.loadLanguageContent();
        this.simulateN8nConnection();
    }

    /**
     * Configuración de eventos
     */
    setupEventListeners() {
        // Selector de idioma en pantalla de bienvenida
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchLanguage(e.target.dataset.lang);
            });
        });

        // Botón de simulación de QR
        document.getElementById('simulate-qr').addEventListener('click', () => {
            this.startChat();
        });

        // Botón de regreso
        document.getElementById('back-btn').addEventListener('click', () => {
            this.goBack();
        });

        // Envío de mensajes
        document.getElementById('send-btn').addEventListener('click', () => {
            this.sendMessage();
        });

        document.getElementById('message-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // Indicador n8n (muestra JSON)
        document.getElementById('n8n-indicator').addEventListener('click', () => {
            this.showLastN8nPayload();
        });

        // Modal
        document.getElementById('close-modal').addEventListener('click', () => {
            this.closeModal();
        });
    }

    /**
     * Contenido multiidioma
     */
    getLanguageContent() {
        return {
            es: {
                welcomeTitle: 'Escaneá el QR y hablá con tu asistente virtual',
                welcomeSubtitle: 'Tu experiencia personalizada te está esperando',
                simulateQR: 'Simular QR Escaneado',
                inputPlaceholder: 'Escribí tu mensaje...',
                greeting: '¡Hola! 👋 Soy tu asistente del Hotel Premium. ¿En qué puedo ayudarte hoy?',
                suggestions: [
                    '🎯 Actividades y recomendaciones',
                    '🏨 Servicios del hotel y horarios',
                    '📍 Lugares turísticos cercanos',
                    '🍽️ Reservar restaurante',
                    '🚕 Pedir taxi'
                ],
                responses: {
                    activities: 'Te recomiendo visitar nuestro spa de lujo (abierto 6am-10pm), la piscina infinity con vista panorámica, y nuestro gimnasio premium 24hs. También tenemos clases de yoga al amanecer y cenas temáticas los miércoles.',
                    services: 'Nuestros servicios incluyen:\n\n🛎️ Conserjería 24hs\n🧽 Housekeeping (9am-5pm)\n🍳 Room Service 24hs\n🚗 Valet parking\n🏊 Piscina & Spa (6am-10pm)\n💼 Business Center\n\n¿Te interesa alguno en particular?',
                    tourism: 'Cerca del hotel encontrarás:\n\n🏛️ Museo Nacional (10 min walking)\n🌳 Parque Central (5 min)\n🛍️ Shopping District (15 min)\n🏖️ Playa Premium (20 min en shuttle)\n🍷 Tour de bodegas (coordino para mañana)\n\n¿Querés que te reserve alguna actividad?',
                    restaurant: '¡Perfecto! Tenemos 3 opciones:\n\n🍽️ Restaurante Principal - Cocina internacional\n🥂 Sky Bar - Cócteles y tapas (piso 15)\n☕ Café Premium - Desayunos y meriendas\n\n¿Para cuántas personas y qué horario preferís?',
                    taxi: '🚕 ¡Perfecto! Te ayudo con el taxi.\n\n¿A dónde necesitás ir?\n- Aeropuerto (35 min - $45)\n- Centro ciudad (15 min - $20) \n- Playa (20 min - $25)\n- Otro destino\n\n¿Confirmamos el servicio?'
                }
            },
            en: {
                welcomeTitle: 'Scan the QR and talk to your virtual assistant',
                welcomeSubtitle: 'Your personalized experience awaits',
                simulateQR: 'Simulate QR Scanned',
                inputPlaceholder: 'Type your message...',
                greeting: 'Hello! 👋 I\'m your Hotel Premium assistant. How can I help you today?',
                suggestions: [
                    '🎯 Activities and recommendations',
                    '🏨 Hotel services and schedules',
                    '📍 Nearby tourist attractions',
                    '🍽️ Book restaurant',
                    '🚕 Request taxi'
                ],
                responses: {
                    activities: 'I recommend visiting our luxury spa (open 6am-10pm), the infinity pool with panoramic views, and our 24h premium gym. We also have sunrise yoga classes and themed dinners on Wednesdays.',
                    services: 'Our services include:\n\n🛎️ 24h Concierge\n🧽 Housekeeping (9am-5pm)\n🍳 24h Room Service\n🚗 Valet parking\n🏊 Pool & Spa (6am-10pm)\n💼 Business Center\n\nAre you interested in any particular service?',
                    tourism: 'Near the hotel you\'ll find:\n\n🏛️ National Museum (10 min walk)\n🌳 Central Park (5 min)\n🛍️ Shopping District (15 min)\n🏖️ Premium Beach (20 min by shuttle)\n🍷 Winery tour (I can arrange for tomorrow)\n\nWould you like me to book any activity?',
                    restaurant: 'Perfect! We have 3 options:\n\n🍽️ Main Restaurant - International cuisine\n🥂 Sky Bar - Cocktails and tapas (15th floor)\n☕ Premium Café - Breakfast and snacks\n\nFor how many people and what time do you prefer?',
                    taxi: '🚕 Perfect! I\'ll help you with the taxi.\n\nWhere do you need to go?\n- Airport (35 min - $45)\n- City center (15 min - $20)\n- Beach (20 min - $25)\n- Other destination\n\nShall we confirm the service?'
                }
            }
        };
    }

    /**
     * Cambio de idioma
     */
    switchLanguage(lang) {
        this.currentLanguage = lang;
        
        // Actualizar botones activos
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        this.loadLanguageContent();
    }

    /**
     * Cargar contenido según idioma
     */
    loadLanguageContent() {
        const content = this.getLanguageContent()[this.currentLanguage];
        
        document.getElementById('welcome-title').textContent = content.welcomeTitle;
        document.getElementById('welcome-subtitle').textContent = content.welcomeSubtitle;
        document.getElementById('simulate-qr').innerHTML = `<i class="fas fa-mobile-alt"></i> ${content.simulateQR}`;
        
        // Si estamos en el chat, actualizar placeholder
        const messageInput = document.getElementById('message-input');
        if (messageInput) {
            messageInput.placeholder = content.inputPlaceholder;
        }
    }

    /**
     * Iniciar conversación (simular escaneo QR)
     */
    startChat() {
        document.getElementById('welcome-screen').classList.remove('active');
        document.getElementById('chat-screen').classList.add('active');
        
        // Habilitar input
        document.getElementById('message-input').disabled = false;
        document.getElementById('send-btn').disabled = false;
        
        // Mensaje de bienvenida con delay
        setTimeout(() => {
            this.addBotMessage(this.getLanguageContent()[this.currentLanguage].greeting);
            this.showSuggestions();
        }, 1000);

        // Simular envío a n8n
        this.sendToN8n('chat_started', { action: 'welcome', timestamp: new Date().toISOString() });
    }

    /**
     * Volver a la pantalla inicial
     */
    goBack() {
        document.getElementById('chat-screen').classList.remove('active');
        document.getElementById('welcome-screen').classList.add('active');
        
        // Limpiar chat
        document.getElementById('chat-messages').innerHTML = '';
        document.getElementById('suggestions').innerHTML = '';
        this.conversationHistory = [];
    }

    /**
     * Mostrar sugerencias
     */
    showSuggestions() {
        const suggestionsContainer = document.getElementById('suggestions');
        const suggestions = this.getLanguageContent()[this.currentLanguage].suggestions;
        
        suggestionsContainer.innerHTML = '';
        
        suggestions.forEach((suggestion, index) => {
            const btn = document.createElement('button');
            btn.className = 'suggestion-btn fade-in';
            btn.textContent = suggestion;
            btn.style.animationDelay = `${index * 0.1}s`;
            
            btn.addEventListener('click', () => {
                this.handleSuggestionClick(suggestion);
            });
            
            suggestionsContainer.appendChild(btn);
        });
    }

    /**
     * Manejar click en sugerencia
     */
    handleSuggestionClick(suggestion) {
        this.addUserMessage(suggestion);
        
        // Simular procesamiento
        this.showTypingIndicator();
        
        setTimeout(() => {
            this.hideTypingIndicator();
            this.processSuggestion(suggestion);
        }, 1500);

        // Enviar a n8n
        this.sendToN8n('suggestion_clicked', {
            suggestion: suggestion,
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Procesar sugerencia y responder
     */
    processSuggestion(suggestion) {
        const responses = this.getLanguageContent()[this.currentLanguage].responses;
        let response = '';

        if (suggestion.includes('Actividades') || suggestion.includes('Activities')) {
            response = responses.activities;
        } else if (suggestion.includes('Servicios') || suggestion.includes('services')) {
            response = responses.services;
        } else if (suggestion.includes('turísticos') || suggestion.includes('tourist')) {
            response = responses.tourism;
        } else if (suggestion.includes('restaurante') || suggestion.includes('restaurant')) {
            response = responses.restaurant;
        } else if (suggestion.includes('taxi') || suggestion.includes('taxi')) {
            response = responses.taxi;
        }

        this.addBotMessage(response);
        
        // Nuevas sugerencias contextuales
        this.showContextualSuggestions(suggestion);
    }

    /**
     * Mostrar sugerencias contextuales
     */
    showContextualSuggestions(originalSuggestion) {
        setTimeout(() => {
            const suggestionsContainer = document.getElementById('suggestions');
            suggestionsContainer.innerHTML = '';

            let contextualSuggestions = [];

            if (this.currentLanguage === 'es') {
                if (originalSuggestion.includes('restaurante')) {
                    contextualSuggestions = ['Para 2 personas, 20:00hs', 'Para 4 personas, 19:30hs', 'Consultar menú', 'Cancelar reserva'];
                } else if (originalSuggestion.includes('taxi')) {
                    contextualSuggestions = ['Al aeropuerto ahora', 'Al centro en 30 min', 'A la playa mañana 10am', 'Mostrar tarifas'];
                } else {
                    contextualSuggestions = ['¿Algo más?', 'Menú principal', 'Hablar con recepción', 'Finalizar chat'];
                }
            } else {
                if (originalSuggestion.includes('restaurant')) {
                    contextualSuggestions = ['For 2 people, 8:00 PM', 'For 4 people, 7:30 PM', 'Check menu', 'Cancel reservation'];
                } else if (originalSuggestion.includes('taxi')) {
                    contextualSuggestions = ['To airport now', 'To downtown in 30 min', 'To beach tomorrow 10am', 'Show rates'];
                } else {
                    contextualSuggestions = ['Anything else?', 'Main menu', 'Talk to reception', 'End chat'];
                }
            }

            contextualSuggestions.forEach((suggestion, index) => {
                const btn = document.createElement('button');
                btn.className = 'suggestion-btn fade-in';
                btn.textContent = suggestion;
                btn.style.animationDelay = `${index * 0.1}s`;
                
                btn.addEventListener('click', () => {
                    this.handleContextualSuggestion(suggestion);
                });
                
                suggestionsContainer.appendChild(btn);
            });
        }, 1000);
    }

    /**
     * Manejar sugerencias contextuales
     */
    handleContextualSuggestion(suggestion) {
        this.addUserMessage(suggestion);
        
        this.showTypingIndicator();
        
        setTimeout(() => {
            this.hideTypingIndicator();
            
            // Respuestas simuladas
            let response = '';
            if (this.currentLanguage === 'es') {
                if (suggestion.includes('Para 2 personas')) {
                    response = '✅ ¡Reserva confirmada!\n\n📅 Fecha: Hoy\n⏰ Hora: 20:00hs\n👥 Personas: 2\n🍽️ Mesa: Restaurante Principal\n\nRecibirás una confirmación por SMS. ¿Necesitás algo más?';
                } else if (suggestion.includes('aeropuerto')) {
                    response = '🚕 ¡Taxi confirmado!\n\n📍 Destino: Aeropuerto\n⏰ Hora: En 10 minutos\n💰 Tarifa: $45 USD\n🚗 Auto: Toyota Camry negro\n\nEl conductor te esperará en recepción. ¿Todo ok?';
                } else {
                    response = '¡Por supuesto! Estoy aquí para ayudarte con cualquier cosa que necesites durante tu estadía. 😊';
                }
            } else {
                if (suggestion.includes('For 2 people')) {
                    response = '✅ Reservation confirmed!\n\n📅 Date: Today\n⏰ Time: 8:00 PM\n👥 People: 2\n🍽️ Table: Main Restaurant\n\nYou\'ll receive an SMS confirmation. Need anything else?';
                } else if (suggestion.includes('airport')) {
                    response = '🚕 Taxi confirmed!\n\n📍 Destination: Airport\n⏰ Time: In 10 minutes\n💰 Fare: $45 USD\n🚗 Car: Black Toyota Camry\n\nDriver will wait at reception. All good?';
                } else {
                    response = 'Of course! I\'m here to help you with anything you need during your stay. 😊';
                }
            }
            
            this.addBotMessage(response);
        }, 1500);

        // Enviar a n8n
        this.sendToN8n('contextual_action', {
            action: suggestion,
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Enviar mensaje manual
     */
    sendMessage() {
        const input = document.getElementById('message-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        this.addUserMessage(message);
        input.value = '';
        
        // Simular procesamiento
        this.showTypingIndicator();
        
        setTimeout(() => {
            this.hideTypingIndicator();
            this.processUserMessage(message);
        }, 1200);

        // Enviar a n8n
        this.sendToN8n('user_message', {
            message: message,
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Procesar mensaje del usuario
     */
    processUserMessage(message) {
        // Respuesta inteligente simulada
        let response = '';
        
        if (this.currentLanguage === 'es') {
            if (message.toLowerCase().includes('hora') || message.toLowerCase().includes('tiempo')) {
                response = `🕐 Son las ${new Date().toLocaleTimeString('es-AR')} y tenés un hermoso día para disfrutar del hotel. ¿Te ayudo con algo específico?`;
            } else if (message.toLowerCase().includes('wifi') || message.toLowerCase().includes('internet')) {
                response = '📶 ¡Por supuesto!\n\nRed: "HotelPremium_Guest"\nContraseña: "Premium2024*"\n\nLa conexión es gratuita y de alta velocidad en todo el hotel. ¿Algo más que necesites?';
            } else if (message.toLowerCase().includes('piscina') || message.toLowerCase().includes('pool')) {
                response = '🏊‍♀️ ¡Excelente elección!\n\nLa piscina infinity está abierta de 6:00 a 22:00hs con vista panorámica a la ciudad. También tenemos servicio de toallas gratuito y un bar poolside.\n\n¿Te interesa reservar una camastro premium?';
            } else {
                response = 'Entiendo tu consulta. Déjame conectarte con nuestro equipo especializado para darte la mejor respuesta posible. Mientras tanto, ¿hay algo más en lo que pueda ayudarte?';
            }
        } else {
            if (message.toLowerCase().includes('time') || message.toLowerCase().includes('hour')) {
                response = `🕐 It's ${new Date().toLocaleTimeString('en-US')} and you have a beautiful day to enjoy the hotel. Can I help you with something specific?`;
            } else if (message.toLowerCase().includes('wifi') || message.toLowerCase().includes('internet')) {
                response = '📶 Of course!\n\nNetwork: "HotelPremium_Guest"\nPassword: "Premium2024*"\n\nThe connection is free and high-speed throughout the hotel. Anything else you need?';
            } else if (message.toLowerCase().includes('pool') || message.toLowerCase().includes('swimming')) {
                response = '🏊‍♀️ Excellent choice!\n\nThe infinity pool is open from 6:00 AM to 10:00 PM with panoramic city views. We also have free towel service and a poolside bar.\n\nWould you like to reserve a premium lounge chair?';
            } else {
                response = 'I understand your inquiry. Let me connect you with our specialized team to give you the best possible answer. Meanwhile, is there anything else I can help you with?';
            }
        }
        
        this.addBotMessage(response);
    }

    /**
     * Agregar mensaje del usuario
     */
    addUserMessage(message) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        
        messageDiv.innerHTML = `
            <div class="message-bubble">${message}</div>
            <div class="message-time">${this.getCurrentTime()}</div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        this.conversationHistory.push({ type: 'user', message, timestamp: new Date() });
    }

    /**
     * Agregar mensaje del bot
     */
    addBotMessage(message) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        
        messageDiv.innerHTML = `
            <div class="message-bubble">${message.replace(/\n/g, '<br>')}</div>
            <div class="message-time">${this.getCurrentTime()}</div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        this.conversationHistory.push({ type: 'bot', message, timestamp: new Date() });
    }

    /**
     * Mostrar indicador de escritura
     */
    showTypingIndicator() {
        if (this.isTyping) return;
        
        this.isTyping = true;
        const messagesContainer = document.getElementById('chat-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="typing-dots">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    /**
     * Ocultar indicador de escritura
     */
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.isTyping = false;
    }

    /**
     * Obtener hora actual formateada
     */
    getCurrentTime() {
        return new Date().toLocaleTimeString('es-AR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    }

    /**
     * Simulación de envío a n8n
     */
    sendToN8n(eventType, data) {
        const payload = {
            webhook_url: this.n8nWebhookUrl,
            event_type: eventType,
            guest_data: {
                room_number: "1205",
                guest_name: "Demo Guest",
                language: this.currentLanguage,
                session_id: this.generateSessionId()
            },
            conversation_data: data,
            hotel_context: {
                hotel_id: "hotel_premium_001",
                location: "Buenos Aires",
                timestamp: new Date().toISOString()
            },
            metadata: {
                user_agent: navigator.userAgent,
                screen_resolution: `${window.screen.width}x${window.screen.height}`,
                session_duration: this.getSessionDuration()
            }
        };

        // Guardar último payload para mostrar en modal
        this.lastN8nPayload = payload;
        
        // Simular envío (en producción sería un fetch real)
        console.log('📤 Enviando a n8n:', payload);
        
        // Simular respuesta exitosa después de un delay
        setTimeout(() => {
            console.log('✅ Respuesta de n8n: Success');
        }, 500);
    }

    /**
     * Mostrar último payload de n8n
     */
    showLastN8nPayload() {
        if (!this.lastN8nPayload) {
            alert('No hay datos de n8n para mostrar aún.');
            return;
        }

        document.getElementById('json-content').textContent = JSON.stringify(this.lastN8nPayload, null, 2);
        document.getElementById('json-modal').classList.add('active');
    }

    /**
     * Cerrar modal
     */
    closeModal() {
        document.getElementById('json-modal').classList.remove('active');
    }

    /**
     * Generar ID de sesión
     */
    generateSessionId() {
        return 'session_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    }

    /**
     * Obtener duración de sesión
     */
    getSessionDuration() {
        if (!this.sessionStart) {
            this.sessionStart = new Date();
        }
        return Math.floor((new Date() - this.sessionStart) / 1000);
    }

    /**
     * Simular conexión con n8n
     */
    simulateN8nConnection() {
        // Simular latencia de conexión
        setTimeout(() => {
            document.getElementById('n8n-indicator').style.display = 'flex';
        }, 1000);
    }
}

/**
 * Inicialización de la aplicación
 */
document.addEventListener('DOMContentLoaded', () => {
    window.hotelAssistant = new HotelAssistant();
});

/**
 * Manejo de modal con clicks fuera
 */
document.addEventListener('click', (e) => {
    const modal = document.getElementById('json-modal');
    if (e.target === modal) {
        window.hotelAssistant.closeModal();
    }
});

/**
 * Funciones de demostración adicionales para la propuesta comercial
 */
class DemoUtils {
    /**
     * Simular diferentes tipos de huéspedes
     */
    static switchGuestProfile(profileType) {
        const profiles = {
            business: {
                name: "Ejecutivo VIP",
                room: "2501",
                preferences: ["wifi_priority", "business_center", "early_breakfast"]
            },
            family: {
                name: "Familia Johnson",
                room: "1203",
                preferences: ["kids_activities", "family_room", "pool_access"]
            },
            luxury: {
                name: "Premium Guest",
                room: "3001",
                preferences: ["concierge_service", "spa_access", "fine_dining"]
            }
        };

        console.log('👤 Perfil de huésped cambiado a:', profiles[profileType]);
        return profiles[profileType];
    }

    /**
     * Simular diferentes escenarios de n8n
     */
    static simulateN8nWorkflow(workflowType) {
        const workflows = {
            reservation: {
                name: "Restaurant Booking Workflow",
                steps: ["validate_guest", "check_availability", "create_reservation", "send_confirmation"],
                estimated_duration: "2-3 seconds"
            },
            concierge: {
                name: "Concierge Service Workflow",
                steps: ["categorize_request", "assign_staff", "process_request", "follow_up"],
                estimated_duration: "5-10 seconds"
            },
            feedback: {
                name: "Guest Feedback Workflow",
                steps: ["collect_feedback", "analyze_sentiment", "route_to_department", "generate_response"],
                estimated_duration: "3-5 seconds"
            }
        };

        console.log('⚡ Simulando workflow n8n:', workflows[workflowType]);
        return workflows[workflowType];
    }
}

// Exportar para uso en demos
window.DemoUtils = DemoUtils;