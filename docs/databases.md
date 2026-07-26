──────                                                                                                                               
  ### 1. For the Current MVP (Hackathon Spec)                                                                                          
                                                                                                                                       
  According to **campaign-localization-app-spec.md** and **campaign-localization-app-spec.md**:                                        
                                                                                                                                       
  │ No persistent external database is required.                                                                                       
                                                                                                                                       
  • Business Profiles: Stored in client-side browser storage (localStorage / React state).                                             
  • Active Jobs & Pipeline Logs: Managed directly in Node.js server memory.                                                            
  • Mock Data: Pre-seeded in Details.md.                                                                                               
  • Generated Assets: Generated on-the-fly in memory, bundled with JSZip, and served directly to the client.                           
  ──────                                                                                                                               
  ### 2. For a Production SaaS Version                                                                                                 
                                                                                                                                       
  If you were to turn this application into a multi-tenant commercial SaaS product, it requires a hybrid storage architecture:         
                                                                                                                                       
     ┌────────────────────────────────────────────────────────────────────────┐                                                        
     │                        Production Data Layer                           │                                                        
     ├───────────────────┬───────────────────┬───────────────┬────────────────┤                                                        
     │   Relational DB   │    Cache & KV     │ Object Store  │   Vector DB    │                                                        
     │ (PostgreSQL/Neon) │   (Redis/Upstash) │   (S3/R2)     │   (Pgvector)   │                                                        
     └───────────────────┴───────────────────┴───────────────┴────────────────┘                                                        
                                                                                                                                       
  #### A. Primary Relational Database (PostgreSQL / Supabase / Neon)                                                                   
                                                                                                                                       
  • Role: Core application state, user accounts, and relational data.                                                                  
  • Tables/Entities:                                                                                                                   
      • users & organizations: Account management, API keys, team access control.                                                      
      • business_profiles: Business details, Japanese descriptions, hours, location, and validated Trusted Facts.                      
      • campaign_requests: Source post text, target platform selection, booking URL, and request status (PENDING, PROCESSING, COMPLETED,
      FAILED).                                                                                                                         
      • campaign_packs: Generated localized captions, hashtags, market rationale, and Japanese meaning checks.                         
      • evidence_reports: Live Market Evidence items (sources, timestamps, confidence scores, and market signals).                     
                                                                                                                                       
                                                                                                                                       
  #### B. Cache & Queue Store (Redis / Upstash)                                                                                        
                                                                                                                                       
  • Role: Real-time pipeline state, rate limiting, and caching live search data.                                                       
  • Use Cases:                                                                                                                         
      • Job Queues (e.g., BullMQ): Orchestrating the 5 sequential AI agent pipeline stages with hard timeouts (up to 120s).            
      • Live Search Caching: Caching live RedNote/Tavily search responses within the 7-day recency window to save API tokens.          
      • Server-Sent Events (SSE) / WebSocket State: Streaming active agent logs and progress updates to the frontend                   
      (/campaign/processing).                                                                                                          
                                                                                                                                       
                                                                                                                                       
  #### C. Object / Blob Storage (AWS S3 / Cloudflare R2 / Vercel Blob)                                                                 
                                                                                                                                       
  • Role: Unstructured media and file bundles.                                                                                         
  • Stored Assets:                                                                                                                     
      • Uploaded Japanese source images (up to 10 MB).                                                                                 
      • Rendered high-res PNG carousel slides (3 slides per Campaign Visual).                                                          
      • Downloadable Campaign Pack .zip archives.                                                                                      
                                                                                                                                       
                                                                                                                                       
  #### D. Vector Database (Pgvector / Pinecone) — Optional                                                                             
                                                                                                                                       
  • Role: Semantic search and brand style memory.                                                                                      
  • Use Cases:                                                                                                                         
      • Storing embeddings of past successful localized campaigns to improve hook matching over time.
      • Searching historical market signals for similar tourism categories across Japan.
  
  ──────
  ### Recommended Production Stack
  
  • Database: PostgreSQL (via Prisma or Drizzle ORM on Neon/Supabase)
  • Queue/Cache: Upstash Redis (serverless, compatible with Vercel)
  • Storage: Cloudflare R2 or Vercel Blob