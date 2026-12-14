import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
   
} from "@/components/ui/sidebar";

export function AppSidebar() {
    return (
        <Sidebar>
            <SidebarHeader>
                <h2>App Sidebar</h2>
            </SidebarHeader>
            <SidebarContent>
                Navigation links
            </SidebarContent>
            <SidebarFooter>
                Logout button
            </SidebarFooter>
        </Sidebar>
    );
}