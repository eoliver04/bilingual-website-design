// @supabase-edge-disable-jwt
import { createClient } from "@supabase/supabase-js";

Deno.serve(async (req) => {
  console.log("=== Get Documents Function started ===");
  
  // CORS headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const url = Deno.env.get("URL") as string;
    const key = Deno.env.get("KEY") as string;
    const supabase = createClient(url, key);

    // Get section parameter from URL
    const urlObj = new URL(req.url);
    const section = urlObj.searchParams.get('section') || 'vida-cristiana';
    
    console.log("Loading files from section:", section);

    // List files in the documents bucket
    const { data: files, error } = await supabase
      .storage
      .from('documents')
      .list(section, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'name', order: 'asc' }
      });

    if (error) {
      console.error("Storage error:", error);
      throw error;
    }

    console.log("Files found:", files?.length || 0);

    // Generate public URLs for each file
    const filesWithUrls = files
      ?.filter(file => !file.name.includes('.emptyFolderPlaceholder'))
      .map(file => {
        const { data: publicUrlData } = supabase
          .storage
          .from('documents')
          .getPublicUrl(`${section}/${file.name}`);
        
        return {
          name: file.name,
          url: publicUrlData.publicUrl,
          size: file.metadata?.size,
          created_at: file.created_at,
          updated_at: file.updated_at
        };
      }) || [];

    console.log("Returning files with URLs:", filesWithUrls.length);

    return new Response(
      JSON.stringify({ files: filesWithUrls }),
      {
        headers: { 
          ...corsHeaders,
          'Content-Type': 'application/json' 
        },
        status: 200,
      }
    );

  } catch (err) {
    console.error("=== CATCH ERROR ===");
    console.error("Error:", err);
    return new Response(
      JSON.stringify({ 
        error: "Internal server error",
        message: err instanceof Error ? err.message : String(err)
      }),
      { 
        status: 500,
        headers: { 
          ...corsHeaders,
          "Content-Type": "application/json" 
        }
      }
    );
  }
});
