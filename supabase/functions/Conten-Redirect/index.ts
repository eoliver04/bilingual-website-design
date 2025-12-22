// @supabase-edge-disable-jwt
import { createClient } from "@supabase/supabase-js";

Deno.serve(async (req) => {
  console.log("=== Function started ===");
  console.log("Request URL:", req.url);
  console.log("Request method:", req.method);
  
  try {
    const pathParts= new URL(req.url).pathname.split("/");
    console.log("Path parts:", pathParts);
    const slug= pathParts[pathParts.length -1];
    console.log("Extracted slug:", slug);
    

    if (!slug) {
      return new Response(JSON.stringify({ error: " Slug is missing" }), {
        status: 400,
      });
    }
    const url = Deno.env.get("URL") as string;
    const key= Deno.env.get("KEY") as string;
    const supabase = createClient(
      url,
      key
    );

    console.log("Looking for slug:", slug);
    
    const { data, error } = await supabase
      .from("public_content")
      .select("bucket,file_path")
      .eq("slug", slug)
      .single();
    
    console.log("Query result - Data:", data, "Error:", error);
    
    if (error || !data) {
      return new Response(JSON.stringify({ 
        error: "Content not found",
        slug: slug,
        dbError: error?.message,
        details: error
      }), {
        status: 404,
      });
    }

    console.log("Data object:", JSON.stringify(data));
    const {bucket, file_path} = data;
    console.log("Supabase URL:", url);
    console.log("Bucket:", bucket);
    console.log("File path:", file_path);

    const publicUrl= `${url}/storage/v1/object/public/${bucket}/${file_path}`;
    console.log("Redirecting to:", publicUrl);
    return new Response(null,{
        status:302,
        headers:{
            Location:publicUrl,
        },
    });

  } catch (err) {
    console.error("=== CATCH ERROR ===");
    console.error("Error:", err);
    console.error("Error message:", err instanceof Error ? err.message : String(err));
    console.error("Error stack:", err instanceof Error ? err.stack : "No stack");
    return new Response(
      JSON.stringify({ 
        error: "Internal server error",
        message: err instanceof Error ? err.message : String(err)
      }),
      { 
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
});
