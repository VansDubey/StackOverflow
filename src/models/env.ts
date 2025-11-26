const env = {
    appwrite:{
        apiKey: process.env.APPWRITE_PUBLIC_API_KEY as string,
        projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID as string,
        projectName: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_NAME as string,
        endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT as string
    }
}

export default env;