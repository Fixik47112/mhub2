# web/app.py
import flet as ft
from flet import *
import aiohttp
import asyncio


class MusicWebApp:
    def __init__(self):
        self.page = None
        self.token = None
        self.user_data = None

    def main(self, page: ft.Page):
        self.page = page
        self.setup_ui()

    def setup_ui(self):
        self.page.title = "MelodyHub - Веб версия"
        self.page.theme_mode = ft.ThemeMode.DARK
        self.page.padding = 0
        self.page.bgcolor = "#0f0f0f"

        # Навигация
        self.nav_bar = ft.NavigationBar(
            destinations=[
                ft.NavigationDestination(icon=ft.icons.HOME, label="Главная"),
                ft.NavigationDestination(icon=ft.icons.SEARCH, label="Поиск"),
                ft.NavigationDestination(icon=ft.icons.LIBRARY_MUSIC, label="Моя медиатека"),
                ft.NavigationDestination(icon=ft.icons.CHAT, label="Чаты"),
                ft.NavigationDestination(icon=ft.icons.PERSON, label="Профиль"),
            ],
            bgcolor="#1a1a1a",
            selected_index=0,
            on_change=self.navigate
        )

        # Главный контейнер
        self.main_content = ft.Container(
            expand=True,
            content=ft.Column()
        )

        # Плеер
        self.player = self.create_player()

        self.page.add(
            ft.Column([
                self.main_content,
                self.player,
                self.nav_bar
            ], expand=True)
        )

        self.load_home_page()

    def create_player(self):
        return ft.Container(
            height=80,
            bgcolor="#1a1a1a",
            padding=15,
            content=ft.Row([
                ft.Row([
                    ft.Image(src="/assets/cover.jpg", width=50, height=50, border_radius=10),
                    ft.Column([
                        ft.Text("Название трека", size=14, weight=ft.FontWeight.BOLD),
                        ft.Text("Исполнитель", size=12, color=ft.colors.GREY_400),
                    ], spacing=0)
                ]),

                ft.Row([
                    ft.IconButton(icon=ft.icons.SKIP_PREVIOUS),
                    ft.IconButton(icon=ft.icons.PLAY_ARROW),
                    ft.IconButton(icon=ft.icons.SKIP_NEXT),
                ]),

                ft.Row([
                    ft.Text("0:00"),
                    ft.Container(
                        width=300,
                        content=ft.ProgressBar(value=0, color="#1db954")
                    ),
                    ft.Text("3:45"),
                ]),

                ft.Row([
                    ft.IconButton(icon=ft.icons.VOLUME_UP),
                    ft.IconButton(icon=ft.icons.PLAYLIST_ADD),
                    ft.IconButton(icon=ft.icons.FAVORITE_BORDER),
                ])
            ], alignment=ft.MainAxisAlignment.SPACE_BETWEEN)
        )

    def load_home_page(self):
        top_tracks = self.fetch_top_tracks()

        self.main_content.content = ft.Column([
            # Заголовок
            ft.Container(
                padding=20,
                content=ft.Column([
                    ft.Text("MelodyHub", size=32, weight=ft.FontWeight.BOLD),
                    ft.Text("Добро пожаловать в мир музыки", size=16, color=ft.colors.GREY_400),
                ])
            ),

            # Топ треки
            ft.Container(
                padding=20,
                content=ft.Column([
                    ft.Row([
                        ft.Text("Топ треки", size=24, weight=ft.FontWeight.BOLD),
                        ft.TextButton("Показать все", on_click=self.show_all_top_tracks)
                    ], alignment=ft.MainAxisAlignment.SPACE_BETWEEN),

                    ft.GridView(
                        max_extent=200,
                        child_aspect_ratio=0.8,
                        spacing=10,
                        run_spacing=10,
                        controls=self.create_track_cards(top_tracks[:10])
                    )
                ])
            ),

            # Рекомендации
            ft.Container(
                padding=20,
                content=ft.Column([
                    ft.Text("Рекомендации для вас", size=24, weight=ft.FontWeight.BOLD),
                    ft.GridView(
                        max_extent=200,
                        child_aspect_ratio=0.8,
                        spacing=10,
                        run_spacing=10,
                        controls=self.create_recommendation_cards()
                    )
                ])
            )
        ], scroll=ft.ScrollMode.ADAPTIVE)

        self.page.update()


# Запуск веб-приложения
def main():
    app = MusicWebApp()
    ft.app(target=app.main, view=ft.WEB_BROWSER)


if __name__ == "__main__":
    main()